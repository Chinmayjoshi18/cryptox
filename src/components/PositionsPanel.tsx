import { useEffect } from 'react';
import { useTradingStore } from '../store/useTradingStore';
import { TrendingUp, TrendingDown, X } from 'lucide-react';

export default function PositionsPanel() {
  const { positions, prices, placeOrder } = useTradingStore();

  const handleClosePosition = (symbol: string, amount: number) => {
    if (window.confirm(`Close position for ${symbol}?`)) {
      const currentPrice = prices[symbol]?.price || 0;
      placeOrder({
        symbol,
        type: 'market',
        side: 'sell',
        price: currentPrice,
        amount,
      });
    }
  };

  // Update position P&L when prices change
  useEffect(() => {
    positions.forEach((position) => {
      const currentPrice = prices[position.symbol]?.price;
      if (currentPrice && currentPrice !== position.currentPrice) {
        const pnl = (currentPrice - position.entryPrice) * position.amount;
        const pnlPercent = ((currentPrice - position.entryPrice) / position.entryPrice) * 100;
        
        position.currentPrice = currentPrice;
        position.pnl = pnl;
        position.pnlPercent = pnlPercent;
      }
    });
  }, [prices, positions]);

  if (positions.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-dark-textSecondary">
        <div className="text-center">
          <p className="text-sm">No open positions</p>
          <p className="text-xs mt-1">Place an order to start trading</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-auto h-full">
      <table className="w-full text-xs">
        <thead className="sticky top-0 bg-dark-surface">
          <tr className="text-left text-dark-textSecondary border-b border-dark-border">
            <th className="px-4 py-2">Symbol</th>
            <th className="px-4 py-2">Side</th>
            <th className="px-4 py-2">Amount</th>
            <th className="px-4 py-2">Entry Price</th>
            <th className="px-4 py-2">Current Price</th>
            <th className="px-4 py-2">P&L</th>
            <th className="px-4 py-2">P&L %</th>
            <th className="px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {positions.map((position) => {
            const isProfit = position.pnl >= 0;
            return (
              <tr
                key={position.symbol}
                className="border-b border-dark-border hover:bg-dark-surface2"
              >
                <td className="px-4 py-2 font-medium">{position.symbol}</td>
                <td className="px-4 py-2">
                  <span
                    className={`px-2 py-0.5 rounded ${
                      position.side === 'long'
                        ? 'bg-success-bg text-success'
                        : 'bg-danger-bg text-danger'
                    }`}
                  >
                    {position.side.toUpperCase()}
                  </span>
                </td>
                <td className="px-4 py-2 font-mono">
                  {position.amount.toFixed(6)}
                </td>
                <td className="px-4 py-2 font-mono">
                  {position.entryPrice.toFixed(2)}
                </td>
                <td className="px-4 py-2 font-mono">
                  {position.currentPrice.toFixed(2)}
                </td>
                <td className="px-4 py-2">
                  <div className={`flex items-center gap-1 ${isProfit ? 'text-success' : 'text-danger'}`}>
                    {isProfit ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span className="font-mono">
                      {isProfit ? '+' : ''}
                      {position.pnl.toFixed(2)}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-2">
                  <span
                    className={`font-mono ${isProfit ? 'text-success' : 'text-danger'}`}
                  >
                    {isProfit ? '+' : ''}
                    {position.pnlPercent.toFixed(2)}%
                  </span>
                </td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => handleClosePosition(position.symbol, position.amount)}
                    className="flex items-center gap-1 px-3 py-1 bg-danger/10 hover:bg-danger/20 text-danger rounded transition-colors text-xs font-medium"
                    title="Close Position"
                  >
                    <X className="w-3 h-3" />
                    Close
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Summary */}
      <div className="sticky bottom-0 bg-dark-surface border-t border-dark-border p-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-dark-textSecondary">Total P&L:</span>
          <span
            className={`font-mono font-medium ${
              positions.reduce((sum, p) => sum + p.pnl, 0) >= 0
                ? 'text-success'
                : 'text-danger'
            }`}
          >
            {positions.reduce((sum, p) => sum + p.pnl, 0) >= 0 ? '+' : ''}
            {positions.reduce((sum, p) => sum + p.pnl, 0).toFixed(2)} USDT
          </span>
        </div>
      </div>
    </div>
  );
}


