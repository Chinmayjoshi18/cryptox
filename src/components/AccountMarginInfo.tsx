import { useTradingStore } from '../store/useTradingStore';
import { useTradingModeStore } from '../store/useTradingModeStore';

export default function AccountMarginInfo() {
  const { balances, positions } = useTradingStore();
  const { mode, marginMode } = useTradingModeStore();

  if (mode !== 'futures') return null;

  const usdtBalance = balances.find(b => b.currency === 'USDT');
  const totalMargin = usdtBalance?.locked || 0;
  const availableBalance = usdtBalance?.available || 0;
  const totalEquity = (usdtBalance?.total || 0);

  // Calculate total unrealized P&L
  const totalUnrealizedPnL = positions.reduce((sum, pos) => sum + pos.pnl, 0);
  
  // Calculate margin ratio
  const marginRatio = totalEquity > 0 ? (totalMargin / totalEquity) * 100 : 0;
  
  // Maintenance margin (typically 50% of initial margin)
  const maintenanceMargin = totalMargin * 0.5;

  const getRatioColor = () => {
    if (marginRatio < 30) return 'text-success';
    if (marginRatio < 60) return 'text-warning';
    return 'text-danger';
  };

  return (
    <div className="bg-dark-surface border-t border-dark-border p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-dark-text">Account</h3>
      </div>

      <div className="grid grid-cols-3 gap-4 text-xs">
        {/* Margin Ratio */}
        <div>
          <div className="text-dark-textSecondary mb-1">Margin Ratio</div>
          <div className={`font-mono font-bold text-sm ${getRatioColor()}`}>
            {marginRatio.toFixed(2)}%
          </div>
        </div>

        {/* Maintenance Margin */}
        <div>
          <div className="text-dark-textSecondary mb-1">Maintenance Margin</div>
          <div className="font-mono font-semibold text-sm text-dark-text">
            {maintenanceMargin.toFixed(4)} USDT
          </div>
        </div>

        {/* Margin Balance */}
        <div>
          <div className="text-dark-textSecondary mb-1">Margin Balance</div>
          <div className="font-mono font-semibold text-sm text-dark-text">
            {totalEquity.toFixed(4)} USDT
          </div>
        </div>
      </div>

      {/* Transfer/Buy Buttons */}
      <div className="flex gap-2 mt-3">
        <button className="flex-1 px-3 py-1.5 bg-dark-surface2 hover:bg-dark-border rounded text-xs font-medium text-dark-text transition-colors">
          Transfer
        </button>
        <button className="flex-1 px-3 py-1.5 bg-primary hover:bg-primary/90 rounded text-xs font-medium text-white transition-colors">
          Buy Crypto
        </button>
        <button className="flex-1 px-3 py-1.5 bg-dark-surface2 hover:bg-dark-border rounded text-xs font-medium text-dark-text transition-colors">
          Swap
        </button>
      </div>
    </div>
  );
}

