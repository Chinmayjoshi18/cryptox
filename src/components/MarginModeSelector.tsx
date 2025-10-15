import { useTradingModeStore } from '../store/useTradingModeStore';
import { Shield, ShieldCheck } from 'lucide-react';

export default function MarginModeSelector() {
  const { mode, marginMode, setMarginMode } = useTradingModeStore();

  if (mode !== 'futures') return null;

  return (
    <div className="flex items-center gap-1 bg-dark-surface rounded-lg p-0.5 text-xs">
      <button
        onClick={() => setMarginMode('cross')}
        className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-all ${
          marginMode === 'cross'
            ? 'bg-warning/20 text-warning shadow-sm'
            : 'text-dark-textSecondary hover:text-dark-text hover:bg-dark-surface2'
        }`}
        title="Cross Margin: All available balance used as margin"
      >
        <ShieldCheck className="w-3 h-3" />
        Cross
      </button>
      <button
        onClick={() => setMarginMode('isolated')}
        className={`flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-all ${
          marginMode === 'isolated'
            ? 'bg-primary/20 text-primary shadow-sm'
            : 'text-dark-textSecondary hover:text-dark-text hover:bg-dark-surface2'
        }`}
        title="Isolated Margin: Only allocated margin at risk"
      >
        <Shield className="w-3 h-3" />
        Isolated
      </button>
    </div>
  );
}

