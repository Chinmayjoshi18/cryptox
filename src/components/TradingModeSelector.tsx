import { useTradingModeStore } from '../store/useTradingModeStore';
import { TrendingUp } from 'lucide-react';

export default function TradingModeSelector() {
  const { mode, setMode } = useTradingModeStore();

  return (
    <div className="flex items-center gap-1">
      <button
        onClick={() => setMode('spot')}
        className={`px-4 py-2 text-sm font-medium transition-all ${
          mode === 'spot'
            ? 'text-primary border-b-2 border-primary'
            : 'text-dark-textSecondary hover:text-dark-text'
        }`}
      >
        Spot
      </button>
      <button
        onClick={() => setMode('futures')}
        className={`px-4 py-2 text-sm font-medium transition-all flex items-center gap-1.5 ${
          mode === 'futures'
            ? 'text-warning border-b-2 border-warning'
            : 'text-dark-textSecondary hover:text-dark-text'
        }`}
      >
        Futures
      </button>
    </div>
  );
}

