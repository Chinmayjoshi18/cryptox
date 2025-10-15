import { useTradingStore } from '../store/useTradingStore';
import { Activity } from 'lucide-react';
import { format } from 'date-fns';

export default function TradesPanel() {
  const { recentTrades, selectedSymbol } = useTradingStore();

  return (
    <div className="h-full flex flex-col bg-dark-surface">
      {/* Header */}
      <div className="h-9 border-b border-dark-border flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-medium text-dark-text">Trades</span>
        </div>
        <button className="text-[11px] text-dark-textSecondary hover:text-dark-text flex items-center gap-1">
          <Activity className="w-3 h-3" />
          <span>Top Movers</span>
        </button>
      </div>

      {/* Column Headers */}
      <div className="h-6 border-b border-dark-border flex items-center px-3 text-[11px] font-medium text-dark-textSecondary">
        <div className="flex-1">Price(USDT)</div>
        <div className="flex-1 text-right">Amount(USDT)</div>
        <div className="flex-1 text-right">Time</div>
      </div>

      {/* Trades List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {recentTrades
          .filter((trade) => trade.symbol === selectedSymbol)
          .slice(0, 50)
          .map((trade) => {
            return (
              <div
                key={trade.id}
                className="h-[18px] flex items-center px-3 text-[11px] hover:bg-dark-bg/50 transition-colors"
              >
                <div className={`flex-1 font-mono tabular-nums ${
                  trade.side === 'buy' ? 'text-success' : 'text-danger'
                }`}>
                  {trade.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="flex-1 text-right font-mono tabular-nums text-dark-text">
                  {(trade.amount * trade.price).toFixed(2)}
                </div>
                <div className="flex-1 text-right font-mono tabular-nums text-dark-textSecondary">
                  {format(trade.timestamp, 'HH:mm:ss')}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

