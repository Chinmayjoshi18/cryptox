import { useState } from 'react';
import { useTradingModeStore } from '../store/useTradingModeStore';
import { ChevronDown, X } from 'lucide-react';

const LEVERAGE_OPTIONS = [1, 2, 3, 5, 10, 20, 25, 50, 75, 100, 125];

export default function LeverageSelector() {
  const { mode, leverage, marginMode, setLeverage } = useTradingModeStore();
  const [isOpen, setIsOpen] = useState(false);
  const [customLeverage, setCustomLeverage] = useState('');

  if (mode !== 'futures') return null;

  const handleLeverageSelect = (value: number) => {
    setLeverage(value);
    setIsOpen(false);
    setCustomLeverage('');
  };

  const handleCustomLeverage = () => {
    const value = parseInt(customLeverage);
    if (value >= 1 && value <= 125) {
      setLeverage(value);
      setIsOpen(false);
      setCustomLeverage('');
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold transition-colors border ${
          marginMode === 'cross'
            ? 'bg-warning/10 border-warning/40 text-warning hover:bg-warning/20'
            : 'bg-primary/10 border-primary/40 text-primary hover:bg-primary/20'
        }`}
      >
        <TrendingUp className="w-3.5 h-3.5" />
        <span>{leverage}x</span>
        <ChevronDown className="w-3 h-3 opacity-70" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full mt-2 right-0 bg-dark-surface border border-dark-border rounded-lg shadow-xl z-50 min-w-[240px]">
            <div className="p-3 border-b border-dark-border flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-dark-text">Select Leverage</h3>
                <p className="text-xs text-dark-textSecondary mt-0.5">Choose your position multiplier</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-dark-textSecondary hover:text-dark-text transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3">
              <div className="grid grid-cols-4 gap-2 mb-3">
                {LEVERAGE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleLeverageSelect(option)}
                    className={`px-3 py-2 rounded text-xs font-medium transition-all ${
                      leverage === option
                        ? 'bg-warning text-dark-bg shadow-lg'
                        : 'bg-dark-surface2 text-dark-text hover:bg-dark-border'
                    }`}
                  >
                    {option}x
                  </button>
                ))}
              </div>

              <div className="pt-3 border-t border-dark-border">
                <p className="text-xs text-dark-textSecondary mb-2">Custom (1-125x)</p>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min="1"
                    max="125"
                    value={customLeverage}
                    onChange={(e) => setCustomLeverage(e.target.value)}
                    placeholder="Enter leverage"
                    className="flex-1 px-3 py-2 bg-dark-bg border border-dark-border rounded text-sm text-dark-text placeholder-dark-textSecondary focus:outline-none focus:border-warning"
                    onKeyPress={(e) => e.key === 'Enter' && handleCustomLeverage()}
                  />
                  <button
                    onClick={handleCustomLeverage}
                    disabled={!customLeverage || parseInt(customLeverage) < 1 || parseInt(customLeverage) > 125}
                    className="px-4 py-2 bg-warning text-dark-bg rounded text-sm font-medium hover:bg-warning/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Set
                  </button>
                </div>
              </div>

              <div className="mt-3 p-2 bg-warning/10 border border-warning/20 rounded text-xs text-warning">
                ⚠️ Higher leverage = Higher risk. Use responsibly!
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function TrendingUp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

