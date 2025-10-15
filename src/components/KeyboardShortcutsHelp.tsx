import { useState } from 'react';
import { Keyboard, X } from 'lucide-react';

export default function KeyboardShortcutsHelp() {
  const [isOpen, setIsOpen] = useState(false);

  const shortcuts = [
    { keys: ['Ctrl/Cmd', 'L'], description: 'Switch to Limit Order' },
    { keys: ['Ctrl/Cmd', 'M'], description: 'Switch to Market Order' },
    { keys: ['Ctrl/Cmd', 'Shift', 'S'], description: 'Switch to Stop-Limit Order' },
    { keys: ['Ctrl/Cmd', 'B'], description: 'Select Buy/Long' },
    { keys: ['Ctrl/Cmd', 'V'], description: 'Select Sell/Short' },
    { keys: ['Ctrl/Cmd', 'F'], description: 'Toggle Spot/Futures' },
    { keys: ['Ctrl/Cmd', '1'], description: 'Set Amount to 25%' },
    { keys: ['Ctrl/Cmd', '2'], description: 'Set Amount to 50%' },
    { keys: ['Ctrl/Cmd', '3'], description: 'Set Amount to 75%' },
    { keys: ['Ctrl/Cmd', '4'], description: 'Set Amount to 100%' },
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 p-3 bg-dark-surface border border-dark-border rounded-full shadow-xl hover:bg-dark-surface2 transition-colors z-40"
        title="Keyboard Shortcuts (Press ?)"
      >
        <Keyboard className="w-5 h-5 text-dark-text" />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-dark-surface border border-dark-border rounded-lg shadow-2xl z-50 w-[600px] max-h-[80vh] overflow-auto">
            <div className="sticky top-0 bg-dark-surface border-b border-dark-border p-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-dark-text flex items-center gap-2">
                <Keyboard className="w-5 h-5" />
                Keyboard Shortcuts
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-dark-surface2 rounded transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4">
              <p className="text-sm text-dark-textSecondary mb-4">
                Use these keyboard shortcuts to trade faster and more efficiently.
              </p>

              <div className="space-y-2">
                {shortcuts.map((shortcut, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-dark-surface2 rounded hover:bg-dark-border transition-colors"
                  >
                    <span className="text-sm text-dark-text">{shortcut.description}</span>
                    <div className="flex items-center gap-1">
                      {shortcut.keys.map((key, i) => (
                        <span key={i}>
                          <kbd className="px-2 py-1 text-xs font-mono bg-dark-bg border border-dark-border rounded shadow-sm">
                            {key}
                          </kbd>
                          {i < shortcut.keys.length - 1 && (
                            <span className="mx-1 text-dark-textSecondary">+</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-3 bg-primary/10 border border-primary/20 rounded">
                <p className="text-xs text-dark-textSecondary">
                  <strong className="text-primary">Pro Tip:</strong> Keyboard shortcuts won't work when you're typing in an input field.
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
