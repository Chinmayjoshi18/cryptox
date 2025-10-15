import { useEffect, useRef } from 'react';
import { createChart, IChartApi, ISeriesApi, CandlestickData } from 'lightweight-charts';
import { useTradingStore } from '../store/useTradingStore';
import { marketDataService } from '../services/marketDataService';
import { BarChart3, TrendingUp } from 'lucide-react';

export default function PriceChart() {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const { selectedSymbol, prices } = useTradingStore();
  const currentPrice = prices[selectedSymbol];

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
      },
      timeScale: {
        borderColor: '#2b2f36',
        timeVisible: true,
        secondsVisible: false,
      },
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
    });

    // Create candlestick series
    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#0ecb81',
      downColor: '#f6465d',
      borderUpColor: '#0ecb81',
      borderDownColor: '#f6465d',
      wickUpColor: '#0ecb81',
      wickDownColor: '#f6465d',
    });

    // Load historical data
    const historicalData = marketDataService.generateCandleData(selectedSymbol);
    candlestickSeries.setData(historicalData as CandlestickData[]);

    chartRef.current = chart;
    seriesRef.current = candlestickSeries;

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
      if (!currentPrice || !seriesRef.current) return;

      const now = Math.floor(Date.now() / 1000);
      if (now > lastTime) {
        // Create new candle
        seriesRef.current.update({
          time: now as any,
          open: currentPrice.price,
          high: currentPrice.price,
          low: currentPrice.price,
          close: currentPrice.price,
        });
        lastTime = now;
      } else {
        // Update current candle
        const lastCandle = historicalData[historicalData.length - 1];
        seriesRef.current.update({
          time: lastTime as any,
          open: lastCandle.open,
          high: Math.max(lastCandle.high, currentPrice.price),
          low: Math.min(lastCandle.low, currentPrice.price),
          close: currentPrice.price,
        });
      }
    }, 1000);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(updateInterval);
      chart.remove();
    };
  }, [selectedSymbol]);

  useEffect(() => {
    // Update chart when price changes
    if (seriesRef.current && currentPrice) {
      const now = Math.floor(Date.now() / 1000);
      seriesRef.current.update({
        time: now as any,
        open: currentPrice.price,
        high: currentPrice.price,
        low: currentPrice.price,
        close: currentPrice.price,
      });
    }
  }, [currentPrice?.price]);

  return (
    <div className="relative w-full h-full">
      {/* Chart Controls */}
      <div className="absolute top-2 left-2 z-10 flex gap-2">
        <div className="bg-dark-surface2 rounded px-3 py-1.5 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-dark-textSecondary" />
          <span className="text-xs text-dark-textSecondary">Candlestick</span>
        </div>
        <button className="bg-dark-surface2 hover:bg-dark-border rounded px-3 py-1.5 text-xs">
          1m
        </button>
        <button className="bg-dark-surface2 hover:bg-dark-border rounded px-3 py-1.5 text-xs text-dark-textSecondary">
          5m
        </button>
        <button className="bg-dark-surface2 hover:bg-dark-border rounded px-3 py-1.5 text-xs text-dark-textSecondary">
          15m
        </button>
        <button className="bg-dark-surface2 hover:bg-dark-border rounded px-3 py-1.5 text-xs text-dark-textSecondary">
          1H
        </button>
        <button className="bg-dark-surface2 hover:bg-dark-border rounded px-3 py-1.5 text-xs text-dark-textSecondary">
          4H
        </button>
        <button className="bg-dark-surface2 hover:bg-dark-border rounded px-3 py-1.5 text-xs text-dark-textSecondary">
          1D
        </button>
      </div>

      {/* Current Price Display */}
      {currentPrice && (
        <div className="absolute top-2 right-2 z-10 bg-dark-surface2 rounded px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="text-lg font-mono font-bold">
              {currentPrice.price.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
            <span
              className={`text-sm flex items-center gap-1 ${
                currentPrice.change24h >= 0 ? 'text-success' : 'text-danger'
              }`}
            >
              <TrendingUp className={`w-3 h-3 ${currentPrice.change24h < 0 ? 'rotate-180' : ''}`} />
              {Math.abs(currentPrice.change24h).toFixed(2)}%
            </span>
          </div>
        </div>
      )}

      <div ref={chartContainerRef} className="w-full h-full" />
    </div>
  );
}


