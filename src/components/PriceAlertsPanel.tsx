import { useState } from 'react';
import { Bell, Plus, X, TrendingUp, TrendingDown } from 'lucide-react';
import { usePriceAlertsStore } from '../store/usePriceAlertsStore';
import { useTradingStore } from '../store/useTradingStore';

export default function PriceAlertsPanel() {
  const { alerts, addAlert, removeAlert } = usePriceAlertsStore();
  const { selectedSymbol, prices } = useTradingStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [targetPrice, setTargetPrice] = useState('');
  const [condition, setCondition] = useState<'above' | 'below'>('above');

  const currentPrice = prices[selectedSymbol]?.price || 0;
  const activeAlerts = alerts.filter((a) => !a.triggered);

  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!targetPrice || parseFloat(targetPrice) <= 0) {
      return;
    }

    addAlert({
      symbol: selectedSymbol,
      targetPrice: parseFloat(targetPrice),
      condition,
    });

    setTargetPrice('');
    setShowAddForm(false);
  };

  return (
    <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Price Alerts</h3>
          <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
            {activeAlerts.length}
          </span>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="p-1.5 hover:bg-dark-surface2 rounded transition-colors"
          title="Add Alert"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Add Alert Form */}
      {showAddForm && (
        <form onSubmit={handleAddAlert} className="mb-4 p-3 bg-dark-surface2 rounded space-y-3">
          <div>
            <label className="text-xs text-dark-textSecondary mb-1 block">
              Alert for {selectedSymbol}
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCondition('above')}
                className={`flex-1 py-2 rounded text-xs font-medium transition-colors ${
                  condition === 'above'
                    ? 'bg-success text-white'
                    : 'bg-dark-border text-dark-textSecondary'
                }`}
              >
                Above
              </button>
              <button
                type="button"
                onClick={() => setCondition('below')}
                className={`flex-1 py-2 rounded text-xs font-medium transition-colors ${
                  condition === 'below'
                    ? 'bg-danger text-white'
                    : 'bg-dark-border text-dark-textSecondary'
                }`}
              >
                Below
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs text-dark-textSecondary mb-1 block">
              Target Price
            </label>
            <input
              type="number"
              value={targetPrice}
              onChange={(e) => setTargetPrice(e.target.value)}
              placeholder={currentPrice.toFixed(2)}
              className="w-full bg-dark-border border border-dark-border rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
              step="0.01"
              required
            />
            <p className="text-xs text-dark-textSecondary mt-1">
              Current: {currentPrice.toFixed(2)}
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="flex-1 py-2 bg-dark-border hover:bg-dark-border/80 rounded text-xs font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 bg-primary hover:bg-primary-hover text-white rounded text-xs font-medium"
            >
              Create Alert
            </button>
          </div>
        </form>
      )}

      {/* Active Alerts List */}
      <div className="space-y-2">
        {activeAlerts.length === 0 ? (
          <div className="text-center py-8 text-dark-textSecondary text-sm">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No active price alerts</p>
            <p className="text-xs mt-1">Click + to create one</p>
          </div>
        ) : (
          activeAlerts.map((alert) => {
            const isAbove = alert.condition === 'above';
            return (
              <div
                key={alert.id}
                className="flex items-center justify-between p-3 bg-dark-surface2 rounded hover:bg-dark-border transition-colors"
              >
                <div className="flex items-center gap-3">
                  {isAbove ? (
                    <TrendingUp className="w-4 h-4 text-success" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-danger" />
                  )}
                  <div>
                    <div className="text-sm font-medium">{alert.symbol}</div>
                    <div className="text-xs text-dark-textSecondary">
                      Alert when {isAbove ? 'above' : 'below'}{' '}
                      <span className="font-mono">{alert.targetPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => removeAlert(alert.id)}
                  className="p-1 hover:bg-dark-surface rounded transition-colors"
                  title="Remove Alert"
                >
                  <X className="w-4 h-4 text-dark-textSecondary" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

