import { useTradingStore } from '../store/useTradingStore';
import { BookOpen } from 'lucide-react';

export default function OrderBook() {
  const orderBook = useTradingStore((state) => state.orderBook);
  const selectedSymbol = useTradingStore((state) => state.selectedSymbol);

  const maxTotal = Math.max(
    ...orderBook.bids.map((b) => b.total),
    ...orderBook.asks.map((a) => a.total)
  );

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="h-10 border-b border-dark-border flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-dark-textSecondary" />
          <span className="text-sm font-medium">Order Book</span>
        </div>
        <span className="text-xs text-dark-textSecondary">{selectedSymbol}</span>
      </div>

      {/* Column Headers */}
      <div className="h-8 border-b border-dark-border flex items-center px-3 text-xs text-dark-textSecondary">
        <div className="flex-1">Price</div>
        <div className="flex-1 text-right">Amount</div>
        <div className="flex-1 text-right">Total</div>
      </div>

      {/* Order Book Data */}
      <div className="flex-1 overflow-y-auto">
        {/* Asks (Sells) - Reversed order to show lowest ask at bottom */}
        <div className="flex flex-col-reverse">
          {orderBook.asks.slice(0, 10).map((ask, index) => {
            const percentage = (ask.total / maxTotal) * 100;
            return (
              <div
                key={`ask-${index}`}
                className="relative h-6 flex items-center px-3 text-xs hover:bg-dark-surface2"
              >
                <div
                  className="absolute inset-y-0 right-0 bg-danger/10"
                  style={{ width: `${percentage}%` }}
                />
                <div className="relative flex w-full">
                  <div className="flex-1 text-danger font-mono">
                    {ask.price.toFixed(2)}
                  </div>
                  <div className="flex-1 text-right font-mono">
                    {ask.amount.toFixed(4)}
                  </div>
                  <div className="flex-1 text-right font-mono text-dark-textSecondary">
                    {ask.total.toFixed(2)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Current Price Separator */}
        <div className="h-10 border-y border-dark-border bg-dark-surface2 flex items-center justify-center">
          <span className="text-lg font-mono font-bold">
            {orderBook.asks[0]?.price.toFixed(2) || '---'}
          </span>
        </div>

        {/* Bids (Buys) */}
        <div>
          {orderBook.bids.slice(0, 10).map((bid, index) => {
            const percentage = (bid.total / maxTotal) * 100;
            return (
              <div
                key={`bid-${index}`}
                className="relative h-6 flex items-center px-3 text-xs hover:bg-dark-surface2"
              >
                <div
                  className="absolute inset-y-0 right-0 bg-success/10"
                  style={{ width: `${percentage}%` }}
                />
                <div className="relative flex w-full">
                  <div className="flex-1 text-success font-mono">
                    {bid.price.toFixed(2)}
                  </div>
                  <div className="flex-1 text-right font-mono">
                    {bid.amount.toFixed(4)}
                  </div>
                  <div className="flex-1 text-right font-mono text-dark-textSecondary">
                    {bid.total.toFixed(2)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


