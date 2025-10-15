import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface AggregationProps {
  onAggregationChange: (value: number) => void;
  currentAggregation: number;
}

const AGGREGATION_OPTIONS = [0.01, 0.1, 1, 10, 50, 100];

export default function OrderBookAggregation({ onAggregationChange, currentAggregation }: AggregationProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 px-2 py-0.5 bg-dark-surface2 hover:bg-dark-border rounded text-xs transition-colors"
      >
        <span>{currentAggregation}</span>
        <ChevronDown className="w-3 h-3" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full mt-1 right-0 bg-dark-surface border border-dark-border rounded shadow-xl z-50 min-w-[80px]">
            {AGGREGATION_OPTIONS.map((option) => (
              <button
                key={option}
                onClick={() => {
                  onAggregationChange(option);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-1.5 text-xs text-left hover:bg-dark-surface2 transition-colors ${
                  option === currentAggregation ? 'text-primary font-semibold' : 'text-dark-text'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

