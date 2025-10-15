import { useEffect, useRef, useState } from 'react';
import { createChart, IChartApi, ISeriesApi, CandlestickData, HistogramData } from 'lightweight-charts';
import { useTradingStore } from '../store/useTradingStore';
import { marketDataService } from '../services/marketDataService';
import { BarChart3, TrendingUp, Activity } from 'lucide-react';

type Timeframe = '1m' | '5m' | '15m' | '1H' | '4H' | '1D';

export default function PriceChartEnhanced() {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const volumeSeriesRef = useRef<ISeriesApi<'Histogram'> | null>(null);
  const { selectedSymbol, prices } = useTradingStore();
  const currentPrice = prices[selectedSymbol];
  
  const [timeframe, setTimeframe] = useState<Timeframe>('1m');
  const [chartType, setChartType] = useState<'candlestick' | 'line'>('candlestick');
  const [showVolume, setShowVolume] = useState(true);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Create chart
    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: '#1a1d20' },
        textColor: '#848e9c',
      },
      grid: {
        vertLines: { color: '#2b2f36' },
        horzLines: { color: '#2b2f36' },
      },
      crosshair: {
        mode: 1,
      },
      rightPriceScale: {
        borderColor: '#2b2f36',
        scaleMargins: {
          top: 0.1,
          bottom: showVolume ? 0.3 : 0.1,
        },
      },
      timeScale: {
        borderColor: '#2b2f36',
        timeVisible: true,
        secondsVisible: false,
      },
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
    });

    // Create candlestick or line series
    let mainSeries: ISeriesApi<'Candlestick'> | ISeriesApi<'Line'>;
    
    if (chartType === 'candlestick') {
      mainSeries = chart.addCandlestickSeries({
        upColor: '#0ecb81',
        downColor: '#f6465d',
        borderUpColor: '#0ecb81',
        borderDownColor: '#f6465d',
        wickUpColor: '#0ecb81',
        wickDownColor: '#f6465d',
      });
      candleSeriesRef.current = mainSeries as ISeriesApi<'Candlestick'>;
    } else {
      mainSeries = chart.addLineSeries({
        color: '#2962ef',
        lineWidth: 2,
      });
    }

    // Add volume series
    let volumeSeries: ISeriesApi<'Histogram'> | null = null;
    if (showVolume) {
      volumeSeries = chart.addHistogramSeries({
        color: '#26a69a',
        priceFormat: {
          type: 'volume',
        },
        priceScaleId: 'volume',
      });
      
      chart.priceScale('volume').applyOptions({
        scaleMargins: {
          top: 0.7,
          bottom: 0,
        },
      });
      
      volumeSeriesRef.current = volumeSeries;
    }

    // Load historical data based on timeframe
    const getIntervalMs = (tf: Timeframe): number => {
      switch (tf) {
        case '1m': return 60000;
        case '5m': return 300000;
        case '15m': return 900000;
        case '1H': return 3600000;
        case '4H': return 14400000;
        case '1D': return 86400000;
        default: return 60000;
      }
    };

    const intervalMs = getIntervalMs(timeframe);
    const historicalData = marketDataService.generateCandleData(selectedSymbol, timeframe, 100);
    
    if (chartType === 'candlestick') {
      mainSeries.setData(historicalData as CandlestickData[]);
    } else {
      const lineData = historicalData.map(candle => ({
        time: candle.time,
        value: candle.close,
      }));
      mainSeries.setData(lineData as any);
    }

    // Set volume data
    if (volumeSeries) {
      const volumeData: HistogramData[] = historicalData.map((candle, index) => {
        const prevClose = index > 0 ? historicalData[index - 1].close : candle.open;
        return {
          time: candle.time,
          value: candle.volume,
          color: candle.close >= prevClose ? '#0ecb8144' : '#f6465d44',
        };
      });
      volumeSeries.setData(volumeData);
    }

    chartRef.current = chart;

    // Handle resize
    const handleResize = () => {
      if (chartContainerRef.current && chartRef.current) {
        chart.applyOptions({
          width: chartContainerRef.current.clientWidth,
          height: chartContainerRef.current.clientHeight,
        });
      }
    };

    window.addEventListener('resize', handleResize);

    // Update with real-time data
    let lastTime = historicalData[historicalData.length - 1].time;
    const updateInterval = setInterval(() => {
      if (!currentPrice) return;

      const now = Math.floor(Date.now() / 1000);
      const currentCandle = Math.floor(now / (intervalMs / 1000)) * (intervalMs / 1000);
      
      if (currentCandle > lastTime) {
        // Create new candle
        const newCandle = {
          time: currentCandle as any,
          open: currentPrice.price,
          high: currentPrice.price,
          low: currentPrice.price,
          close: currentPrice.price,
        };
        
        if (chartType === 'candlestick' && candleSeriesRef.current) {
          candleSeriesRef.current.update(newCandle);
        } else if (mainSeries) {
          (mainSeries as any).update({ time: currentCandle, value: currentPrice.price });
        }
        
        if (volumeSeries) {
          volumeSeries.update({
            time: currentCandle as any,
            value: Math.random() * 50,
            color: '#0ecb8144',
          });
        }
        
        lastTime = currentCandle;
      } else {
        // Update current candle
        const lastCandle = historicalData[historicalData.length - 1];
        const updatedCandle = {
          time: lastTime as any,
          open: lastCandle.open,
          high: Math.max(lastCandle.high, currentPrice.price),
          low: Math.min(lastCandle.low, currentPrice.price),
          close: currentPrice.price,
        };
        
        if (chartType === 'candlestick' && candleSeriesRef.current) {
          candleSeriesRef.current.update(updatedCandle);
        } else if (mainSeries) {
          (mainSeries as any).update({ time: lastTime, value: currentPrice.price });
        }
      }
    }, 1000);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(updateInterval);
      chart.remove();
    };
  }, [selectedSymbol, timeframe, chartType, showVolume]);

  useEffect(() => {
    // Update chart when price changes
    if ((candleSeriesRef.current || chartRef.current) && currentPrice) {
      const now = Math.floor(Date.now() / 1000);
      if (chartType === 'candlestick' && candleSeriesRef.current) {
        candleSeriesRef.current.update({
          time: now as any,
          open: currentPrice.price,
          high: currentPrice.price,
          low: currentPrice.price,
          close: currentPrice.price,
        });
      }
    }
  }, [currentPrice?.price, chartType]);

  const timeframes: { value: Timeframe; label: string }[] = [
    { value: '1m', label: '1m' },
    { value: '5m', label: '5m' },
    { value: '15m', label: '15m' },
    { value: '1H', label: '1H' },
    { value: '4H', label: '4H' },
    { value: '1D', label: '1D' },
  ];

  return (
    <div className="relative w-full h-full">
      {/* Chart Controls */}
      <div className="absolute top-2 left-2 z-10 flex gap-2 flex-wrap">
        {/* Chart Type */}
        <div className="bg-dark-surface2 rounded flex items-center">
          <button
            onClick={() => setChartType('candlestick')}
            className={`px-3 py-1.5 rounded-l flex items-center gap-1 text-xs transition-colors ${
              chartType === 'candlestick'
                ? 'bg-primary text-white'
                : 'text-dark-textSecondary hover:text-dark-text'
            }`}
          >
            <BarChart3 className="w-3 h-3" />
            <span>Candles</span>
          </button>
          <button
            onClick={() => setChartType('line')}
            className={`px-3 py-1.5 rounded-r flex items-center gap-1 text-xs transition-colors ${
              chartType === 'line'
                ? 'bg-primary text-white'
                : 'text-dark-textSecondary hover:text-dark-text'
            }`}
          >
            <Activity className="w-3 h-3" />
            <span>Line</span>
          </button>
        </div>

        {/* Timeframe Selection */}
        <div className="bg-dark-surface2 rounded flex">
          {timeframes.map((tf) => (
            <button
              key={tf.value}
              onClick={() => setTimeframe(tf.value)}
              className={`px-3 py-1.5 text-xs transition-colors first:rounded-l last:rounded-r ${
                timeframe === tf.value
                  ? 'bg-primary text-white'
                  : 'text-dark-textSecondary hover:text-dark-text hover:bg-dark-border'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>

        {/* Volume Toggle */}
        <button
          onClick={() => setShowVolume(!showVolume)}
          className={`px-3 py-1.5 rounded text-xs transition-colors ${
            showVolume
              ? 'bg-primary text-white'
              : 'bg-dark-surface2 text-dark-textSecondary hover:text-dark-text'
          }`}
        >
          Volume
        </button>
      </div>

      {/* Current Price Display */}
      {currentPrice && (
        <div className="absolute top-2 right-2 z-10 bg-dark-surface2/95 backdrop-blur-sm rounded px-3 py-2 border border-dark-border">
          <div className="flex items-center gap-3">
            <div>
              <div className="text-xs text-dark-textSecondary">Price</div>
              <div className="text-lg font-mono font-bold">
                {currentPrice.price.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </div>
            </div>
            <div>
              <div className="text-xs text-dark-textSecondary">24h Change</div>
              <div
                className={`text-sm font-medium flex items-center gap-1 ${
                  currentPrice.change24h >= 0 ? 'text-success' : 'text-danger'
                }`}
              >
                <TrendingUp className={`w-3 h-3 ${currentPrice.change24h < 0 ? 'rotate-180' : ''}`} />
                {currentPrice.change24h >= 0 ? '+' : ''}
                {currentPrice.change24h.toFixed(2)}%
              </div>
            </div>
          </div>
        </div>
      )}

      <div ref={chartContainerRef} className="w-full h-full" />
    </div>
  );
}

