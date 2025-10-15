import { useTradingModeStore } from '../store/useTradingModeStore';
import { useTradingStore } from '../store/useTradingStore';
import { AlertTriangle, TrendingDown, TrendingUp } from 'lucide-react';

export default function PositionRiskDisplay() {
  const { mode, leverage, marginMode } = useTradingModeStore();
  const { balances, positions, prices } = useTradingStore();
  
  if (mode !== 'futures' || positions.length === 0) return null;

  const usdtBalance = balances.find(b => b.currency === 'USDT');
  const totalMargin = usdtBalance?.locked || 0;
  const availableBalance = usdtBalance?.available || 0;
  const totalEquity = (usdtBalance?.total || 0);

  // Calculate total unrealized P&L
  const totalUnrealizedPnL = positions.reduce((sum, pos) => sum + pos.pnl, 0);
  
  // Calculate margin ratio
  const marginRatio = totalEquity > 0 ? (totalMargin / totalEquity) * 100 : 0;
  const accountEquity = totalEquity + totalUnrealizedPnL;

  // Liquidation warning levels
  const getMarginLevel = () => {
    if (marginRatio < 30) return { color: 'text-success', bg: 'bg-success/10', status: 'Safe' };
    if (marginRatio < 60) return { color: 'text-warning', bg: 'bg-warning/10', status: 'Warning' };
    return { color: 'text-danger', bg: 'bg-danger/10', status: 'Danger' };
  };

  const marginLevel = getMarginLevel();

  return (
    <div className="border-t border-dark-border bg-dark-surface2/50 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-dark-text flex items-center gap-1">
          <AlertTriangle className="w-3.5 h-3.5 text-warning" />
          Risk Management
        </span>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${marginLevel.bg} ${marginLevel.color}`}>
          {marginLevel.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 text-[11px]">
        {/* Margin Mode */}
        <div className="bg-dark-surface rounded p-2">
          <div className="text-dark-textSecondary mb-0.5">Margin Mode</div>
          <div className={`font-bold ${marginMode === 'cross' ? 'text-warning' : 'text-primary'}`}>
            {marginMode === 'cross' ? 'Cross' : 'Isolated'}
          </div>
        </div>

        {/* Leverage */}
        <div className="bg-dark-surface rounded p-2">
          <div className="text-dark-textSecondary mb-0.5">Leverage</div>
          <div className="font-bold text-warning">{leverage}x</div>
        </div>

        {/* Account Equity */}
        <div className="bg-dark-surface rounded p-2">
          <div className="text-dark-textSecondary mb-0.5">Account Equity</div>
          <div className="font-mono font-semibold text-dark-text">
            {accountEquity.toFixed(2)} <span className="text-[9px] text-dark-textSecondary">USDT</span>
          </div>
        </div>

        {/* Margin Used */}
        <div className="bg-dark-surface rounded p-2">
          <div className="text-dark-textSecondary mb-0.5">Margin Used</div>
          <div className="font-mono font-semibold text-dark-text">
            {totalMargin.toFixed(2)} <span className="text-[9px] text-dark-textSecondary">USDT</span>
          </div>
        </div>

        {/* Available Margin */}
        <div className="bg-dark-surface rounded p-2">
          <div className="text-dark-textSecondary mb-0.5">Available</div>
          <div className="font-mono font-semibold text-dark-text">
            {availableBalance.toFixed(2)} <span className="text-[9px] text-dark-textSecondary">USDT</span>
          </div>
        </div>

        {/* Unrealized P&L */}
        <div className="bg-dark-surface rounded p-2">
          <div className="text-dark-textSecondary mb-0.5 flex items-center gap-1">
            {totalUnrealizedPnL >= 0 ? (
              <TrendingUp className="w-3 h-3 text-success" />
            ) : (
              <TrendingDown className="w-3 h-3 text-danger" />
            )}
            Unrealized P&L
          </div>
          <div className={`font-mono font-bold ${totalUnrealizedPnL >= 0 ? 'text-success' : 'text-danger'}`}>
            {totalUnrealizedPnL >= 0 ? '+' : ''}{totalUnrealizedPnL.toFixed(2)}
          </div>
        </div>

        {/* Margin Ratio */}
        <div className="col-span-2 bg-dark-surface rounded p-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-dark-textSecondary">Margin Ratio</span>
            <span className={`font-bold ${marginLevel.color}`}>
              {marginRatio.toFixed(2)}%
            </span>
          </div>
          <div className="w-full bg-dark-border rounded-full h-1.5 overflow-hidden">
            <div
              className={`h-full transition-all ${
                marginRatio < 30 ? 'bg-success' : marginRatio < 60 ? 'bg-warning' : 'bg-danger'
              }`}
              style={{ width: `${Math.min(marginRatio, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {marginRatio > 60 && (
        <div className="mt-2 p-2 bg-danger/10 border border-danger/30 rounded text-[10px] text-danger flex items-start gap-1.5">
          <AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" />
          <span>
            High margin usage! Risk of liquidation. Consider reducing positions or adding margin.
          </span>
        </div>
      )}
    </div>
  );
}

