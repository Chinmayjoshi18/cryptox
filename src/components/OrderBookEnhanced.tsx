import { useTradingStore } from '../store/useTradingStore';
import { useTradingModeStore } from '../store/useTradingModeStore';
import { useState, useMemo } from 'react';
import OrderBookAggregation from './OrderBookAggregation';

export default function OrderBookEnhanced() {
  const { orderBook, selectedSymbol, setOrderSide, setOrderType } = useTradingStore();
  const [hoveredPrice, setHoveredPrice] = useState<number | null>(null);
  const [aggregation, setAggregation] = useState<number>(0.1);

  // Aggregate order book based on selected aggregation level
  const aggregatedOrderBook = useMemo(() => {
    const aggregateLevels = (levels: typeof orderBook.bids) => {
      const aggregated = new Map<number, { price: number; amount: number; total: number }>();
      
      levels.forEach(level => {
        const aggPrice = Math.floor(level.price / aggregation) * aggregation;
        const existing = aggregated.get(aggPrice);
        
        if (existing) {
          existing.amount += level.amount;
          existing.total += level.total;
        } else {
          aggregated.set(aggPrice, {
            price: aggPrice,
            amount: level.amount,
            total: level.total
          });
        }
      });
      
      return Array.from(aggregated.values());
    };
    
    return {
      bids: aggregateLevels(orderBook.bids),
      asks: aggregateLevels(orderBook.asks)
    };
  }, [orderBook, aggregation]);

  const maxTotal = Math.max(
    ...aggregatedOrderBook.bids.map((b) => b.total),
    ...aggregatedOrderBook.asks.map((a) => a.total)
  );

  const handlePriceClick = (price: number, side: 'buy' | 'sell') => {
    setOrderType('limit');
    setOrderSide(side);
    
    window.dispatchEvent(new CustomEvent('orderbook-price-selected', {
      detail: { price }
    }));
  };

  const currentPrice = orderBook.asks[0]?.price || 0;

  const { mode, marginMode, leverage } = useTradingModeStore();

  return (
    <div className="h-full flex flex-col bg-dark-surface">
      {/* Header */}
      <div className="h-9 border-b border-dark-border flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-medium text-dark-text">Order Book</span>
        </div>
        <div className="flex items-center gap-2">
          {mode === 'futures' && (
            <>
              <span className={`text-[11px] font-semibold px-1.5 py-0.5 rounded ${
                marginMode === 'cross' ? 'bg-warning/15 text-warning' : 'bg-primary/15 text-primary'
              }`}>
                {marginMode === 'cross' ? 'Cross' : 'Isolated'}
              </span>
              <span className="text-[11px] font-semibold text-warning">{leverage}x</span>
            </>
          )}
          <OrderBookAggregation 
            currentAggregation={aggregation}
            onAggregationChange={setAggregation}
          />
        </div>
      </div>

      {/* Column Headers */}
      <div className="h-6 border-b border-dark-border flex items-center px-3 text-[11px] font-medium text-dark-textSecondary">
        <div className="flex-1">Price(USDT)</div>
        <div className="flex-1 text-right">Size(BTC)</div>
        <div className="flex-1 text-right">Sum(BTC)</div>
      </div>

      {/* Order Book Data */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Asks (Sells) - Reversed order to show lowest ask at bottom */}
        <div className="flex-1 overflow-y-auto flex flex-col-reverse scrollbar-thin">
          {aggregatedOrderBook.asks.slice(0, 20).map((ask, index) => {
            const percentage = (ask.total / maxTotal) * 100;
            const isHovered = hoveredPrice === ask.price;
            return (
              <div
                key={`ask-${index}`}
                className={`relative h-[18px] flex items-center px-3 text-[11px] cursor-pointer transition-colors ${
                  isHovered ? 'bg-danger/10' : 'hover:bg-dark-bg/50'
                }`}
                onClick={() => handlePriceClick(ask.price, 'buy')}
                onMouseEnter={() => setHoveredPrice(ask.price)}
                onMouseLeave={() => setHoveredPrice(null)}
              >
                <div
                  className="absolute inset-y-0 right-0 bg-danger/8 transition-all"
                  style={{ width: `${percentage}%` }}
                />
                <div className="relative flex w-full items-center">
                  <div className="flex-1 text-danger font-mono tabular-nums">
                    {ask.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div className="flex-1 text-right font-mono tabular-nums text-dark-text">
                    {ask.amount.toFixed(6)}
                  </div>
                  <div className="flex-1 text-right font-mono tabular-nums text-dark-textSecondary">
                    {ask.total.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Current Price Separator */}
        <div className="h-9 border-y border-dark-border bg-dark-bg flex items-center justify-between px-3 shrink-0">
          <div className="flex items-center gap-2">
            <span className={`text-lg font-mono font-bold tabular-nums ${
              currentPrice > 0 ? 'text-success' : 'text-danger'
            }`}>
              {currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className="text-[11px] text-dark-textSecondary">≈ ${currentPrice.toFixed(2)}</span>
          </div>
        </div>

        {/* Bids (Buys) */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {aggregatedOrderBook.bids.slice(0, 20).map((bid, index) => {
            const percentage = (bid.total / maxTotal) * 100;
            const isHovered = hoveredPrice === bid.price;
            return (
              <div
                key={`bid-${index}`}
                className={`relative h-[18px] flex items-center px-3 text-[11px] cursor-pointer transition-colors ${
                  isHovered ? 'bg-success/10' : 'hover:bg-dark-bg/50'
                }`}
                onClick={() => handlePriceClick(bid.price, 'sell')}
                onMouseEnter={() => setHoveredPrice(bid.price)}
                onMouseLeave={() => setHoveredPrice(null)}
              >
                <div
                  className="absolute inset-y-0 right-0 bg-success/8 transition-all"
                  style={{ width: `${percentage}%` }}
                />
                <div className="relative flex w-full items-center">
                  <div className="flex-1 text-success font-mono tabular-nums">
                    {bid.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                  <div className="flex-1 text-right font-mono tabular-nums text-dark-text">
                    {bid.amount.toFixed(6)}
                  </div>
                  <div className="flex-1 text-right font-mono tabular-nums text-dark-textSecondary">
                    {bid.total.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Summary */}
      <div className="h-7 border-t border-dark-border flex items-center justify-between px-3 bg-dark-bg/50 text-[10px] text-dark-textSecondary">
        <span>Spread: {((aggregatedOrderBook.asks[0]?.price - aggregatedOrderBook.bids[0]?.price) || 0).toFixed(2)}</span>
        <span className="font-mono tabular-nums">{(((aggregatedOrderBook.asks[0]?.price - aggregatedOrderBook.bids[0]?.price) / aggregatedOrderBook.asks[0]?.price * 100) || 0).toFixed(3)}%</span>
      </div>
    </div>
  );
}
