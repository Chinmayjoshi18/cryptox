import { useTradingStore } from '../store/useTradingStore';
import { Clock } from 'lucide-react';
import { format } from 'date-fns';

export default function RecentTrades() {
  const recentTrades = useTradingStore((state) => state.recentTrades);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="h-10 border-b border-dark-border flex items-center px-3 gap-2">
        <Clock className="w-4 h-4 text-dark-textSecondary" />
        <span className="text-sm font-medium">Recent Trades</span>
      </div>

      {/* Column Headers */}
      <div className="h-8 border-b border-dark-border flex items-center px-3 text-xs text-dark-textSecondary">
        <div className="flex-1">Price</div>
        <div className="flex-1 text-right">Amount</div>
        <div className="w-16 text-right">Time</div>
      </div>

      {/* Trades List */}
      <div className="flex-1 overflow-y-auto">
        {recentTrades.map((trade) => (
          <div
            key={trade.id}
            className="h-6 flex items-center px-3 text-xs hover:bg-dark-surface2"
          >
            <div
              className={`flex-1 font-mono ${
                trade.side === 'buy' ? 'text-success' : 'text-danger'
              }`}
            >
              {trade.price.toFixed(2)}
            </div>
            <div className="flex-1 text-right font-mono">
              {trade.amount.toFixed(4)}
            </div>
            <div className="w-16 text-right text-dark-textSecondary">
              {format(trade.timestamp, 'HH:mm:ss')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


