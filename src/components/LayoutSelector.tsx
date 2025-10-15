import { Layout, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { useLayoutStore, LayoutPreset } from '../store/useLayoutStore';

export default function LayoutSelector() {
  const { currentLayout, setLayout, resetLayout } = useLayoutStore();
  const [isOpen, setIsOpen] = useState(false);

  const layouts: { value: LayoutPreset; label: string; description: string }[] = [
    { value: 'classic', label: 'Classic', description: 'Balanced layout for all traders' },
    { value: 'compact', label: 'Compact', description: 'More chart space, minimal panels' },
    { value: 'pro', label: 'Pro', description: 'Maximum info, advanced trading' },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-dark-surface2 hover:bg-dark-border rounded transition-colors"
        title="Change Layout"
      >
        <Layout className="w-4 h-4" />
        <span className="text-xs font-medium">{currentLayout}</span>
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <div className="absolute right-0 top-full mt-2 w-64 bg-dark-surface border border-dark-border rounded-lg shadow-xl z-50 p-2">
            <div className="flex items-center justify-between px-2 py-1 mb-2">
              <span className="text-xs font-semibold text-dark-text">Layout Presets</span>
              <button
                onClick={() => {
                  resetLayout();
                  setIsOpen(false);
                }}
                className="p-1 hover:bg-dark-surface2 rounded transition-colors"
                title="Reset Layout"
              >
                <RotateCcw className="w-3 h-3 text-dark-textSecondary" />
              </button>
            </div>

            <div className="space-y-1">
              {layouts.map((layout) => (
                <button
                  key={layout.value}
                  onClick={() => {
                    setLayout(layout.value);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded transition-colors ${
                    currentLayout === layout.value
                      ? 'bg-primary text-white'
                      : 'hover:bg-dark-surface2'
                  }`}
                >
                  <div className="font-medium text-sm">{layout.label}</div>
                  <div className="text-xs opacity-75">{layout.description}</div>
                </button>
              ))}
            </div>

            <div className="mt-3 px-2 py-2 bg-dark-surface2 rounded text-xs text-dark-textSecondary">
              💡 Tip: Drag panel edges to customize sizes
            </div>
          </div>
        </>
      )}
    </div>
  );
}

