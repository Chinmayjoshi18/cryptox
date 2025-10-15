import { useTradingStore } from '../store/useTradingStore';
import { TrendingUp, TrendingDown, DollarSign, PieChart } from 'lucide-react';
import { useMemo } from 'react';

export default function PortfolioStats() {
  const { balances, positions, orderHistory } = useTradingStore();

  const stats = useMemo(() => {
    const usdtBalance = balances.find(b => b.currency === 'USDT');
    const initialBalance = 10000;
    
    // Calculate total portfolio value
    const portfolioValue = balances.reduce((sum, balance) => {
      if (balance.currency === 'USDT') {
        return sum + balance.total;
      }
      // For crypto balances, calculate value based on positions
      const position = positions.find(p => p.symbol.startsWith(balance.currency));
      if (position) {
        return sum + (balance.total * position.currentPrice);
      }
      return sum;
    }, 0);

    // Calculate total P&L
    const totalPnL = portfolioValue - initialBalance;
    const totalPnLPercent = (totalPnL / initialBalance) * 100;

    // Calculate total trades
    const totalTrades = orderHistory.filter(o => o.status === 'filled').length;

    // Calculate winning trades
    const filledOrders = orderHistory.filter(o => o.status === 'filled');
    let winningTrades = 0;
    let losingTrades = 0;

    // Simple heuristic: compare execution price with current position
    filledOrders.forEach(order => {
      const position = positions.find(p => p.symbol === order.symbol);
      if (position) {
        if (order.side === 'buy' && position.currentPrice > order.price) {
          winningTrades++;
        } else if (order.side === 'sell' && position.currentPrice < order.price) {
          winningTrades++;
        } else {
          losingTrades++;
        }
      }
    });

    const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;

    return {
      portfolioValue,
      totalPnL,
      totalPnLPercent,
      totalTrades,
      winningTrades,
      losingTrades,
      winRate,
      availableBalance: usdtBalance?.available || 0,
      lockedBalance: usdtBalance?.locked || 0,
    };
  }, [balances, positions, orderHistory]);

  return (
    <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4">
        <PieChart className="w-5 h-5 text-primary" />
        <h3 className="font-semibold">Portfolio Overview</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Portfolio Value */}
        <div className="bg-dark-surface2 rounded-lg p-3">
          <div className="flex items-center gap-1 text-dark-textSecondary text-xs mb-1">
            <DollarSign className="w-3 h-3" />
            <span>Portfolio Value</span>
          </div>
          <div className="text-xl font-bold font-mono">
            ${stats.portfolioValue.toFixed(2)}
          </div>
        </div>

        {/* Total P&L */}
        <div className="bg-dark-surface2 rounded-lg p-3">
          <div className="flex items-center gap-1 text-dark-textSecondary text-xs mb-1">
            {stats.totalPnL >= 0 ? (
              <TrendingUp className="w-3 h-3 text-success" />
            ) : (
              <TrendingDown className="w-3 h-3 text-danger" />
            )}
            <span>Total P&L</span>
          </div>
          <div className={`text-xl font-bold font-mono ${stats.totalPnL >= 0 ? 'text-success' : 'text-danger'}`}>
            {stats.totalPnL >= 0 ? '+' : ''}${stats.totalPnL.toFixed(2)}
          </div>
          <div className={`text-xs ${stats.totalPnL >= 0 ? 'text-success' : 'text-danger'}`}>
            {stats.totalPnL >= 0 ? '+' : ''}{stats.totalPnLPercent.toFixed(2)}%
          </div>
        </div>

        {/* Total Trades */}
        <div className="bg-dark-surface2 rounded-lg p-3">
          <div className="text-dark-textSecondary text-xs mb-1">Total Trades</div>
          <div className="text-xl font-bold font-mono">{stats.totalTrades}</div>
          <div className="text-xs text-dark-textSecondary">
            {stats.winningTrades}W / {stats.losingTrades}L
          </div>
        </div>

        {/* Win Rate */}
        <div className="bg-dark-surface2 rounded-lg p-3">
          <div className="text-dark-textSecondary text-xs mb-1">Win Rate</div>
          <div className="text-xl font-bold font-mono">
            {stats.winRate.toFixed(1)}%
          </div>
          <div className="w-full bg-dark-border rounded-full h-1.5 mt-1">
            <div
              className="bg-success h-1.5 rounded-full transition-all"
              style={{ width: `${stats.winRate}%` }}
            />
          </div>
        </div>
      </div>

      {/* Balance Breakdown */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="bg-dark-surface2 rounded p-2">
          <div className="text-xs text-dark-textSecondary">Available Balance</div>
          <div className="text-sm font-mono font-medium text-success">
            ${stats.availableBalance.toFixed(2)} USDT
          </div>
        </div>
        <div className="bg-dark-surface2 rounded p-2">
          <div className="text-xs text-dark-textSecondary">Locked in Orders</div>
          <div className="text-sm font-mono font-medium text-yellow-500">
            ${stats.lockedBalance.toFixed(2)} USDT
          </div>
        </div>
      </div>
    </div>
  );
}

