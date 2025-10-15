import { X, Settings, Volume2, VolumeX, Check } from 'lucide-react';
import { useSettingsStore } from '../store/useSettingsStore';
import { useState } from 'react';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const {
    confirmOrders,
    soundEnabled,
    defaultOrderType,
    showVolume,
    chartType,
    setConfirmOrders,
    setSoundEnabled,
    setDefaultOrderType,
    setShowVolume,
    setChartType,
    resetSettings,
  } = useSettingsStore();

  const [showResetConfirm, setShowResetConfirm] = useState(false);

  if (!isOpen) return null;

  const handleReset = () => {
    resetSettings();
    setShowResetConfirm(false);
    setTimeout(() => {
      window.location.reload();
    }, 500);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-dark-surface border border-dark-border rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            <h3 className="text-xl font-semibold">Settings</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-dark-surface2 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {/* Trading Settings */}
          <div>
            <h4 className="text-sm font-semibold text-dark-text mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-primary rounded"></span>
              Trading Preferences
            </h4>
            <div className="space-y-3 ml-3">
              {/* Confirm Orders */}
              <div className="flex items-center justify-between py-2">
                <div>
                  <div className="text-sm font-medium">Order Confirmation</div>
                  <div className="text-xs text-dark-textSecondary">
                    Show confirmation dialog before placing orders
                  </div>
                </div>
                <button
                  onClick={() => setConfirmOrders(!confirmOrders)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    confirmOrders ? 'bg-success' : 'bg-dark-border'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      confirmOrders ? 'translate-x-6' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Sound Notifications */}
              <div className="flex items-center justify-between py-2">
                <div>
                  <div className="text-sm font-medium flex items-center gap-2">
                    {soundEnabled ? (
                      <Volume2 className="w-4 h-4 text-success" />
                    ) : (
                      <VolumeX className="w-4 h-4 text-dark-textSecondary" />
                    )}
                    Sound Notifications
                  </div>
                  <div className="text-xs text-dark-textSecondary">
                    Play sound when orders are executed
                  </div>
                </div>
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    soundEnabled ? 'bg-success' : 'bg-dark-border'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      soundEnabled ? 'translate-x-6' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Default Order Type */}
              <div className="py-2">
                <div className="text-sm font-medium mb-2">Default Order Type</div>
                <div className="flex gap-2">
                  {['market', 'limit', 'stop-limit'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setDefaultOrderType(type as any)}
                      className={`flex-1 py-2 px-3 rounded text-sm font-medium transition-colors ${
                        defaultOrderType === type
                          ? 'bg-primary text-white'
                          : 'bg-dark-surface2 text-dark-textSecondary hover:bg-dark-border'
                      }`}
                    >
                      {type === 'stop-limit' ? 'Stop-Limit' : type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Display Settings */}
          <div>
            <h4 className="text-sm font-semibold text-dark-text mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-primary rounded"></span>
              Display Preferences
            </h4>
            <div className="space-y-3 ml-3">
              {/* Chart Type */}
              <div className="py-2">
                <div className="text-sm font-medium mb-2">Chart Type</div>
                <div className="flex gap-2">
                  {['candlestick', 'line'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setChartType(type as any)}
                      className={`flex-1 py-2 px-3 rounded text-sm font-medium transition-colors ${
                        chartType === type
                          ? 'bg-primary text-white'
                          : 'bg-dark-surface2 text-dark-textSecondary hover:bg-dark-border'
                      }`}
                    >
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Show Volume */}
              <div className="flex items-center justify-between py-2">
                <div>
                  <div className="text-sm font-medium">Show Volume Bars</div>
                  <div className="text-xs text-dark-textSecondary">
                    Display volume histogram below price chart
                  </div>
                </div>
                <button
                  onClick={() => setShowVolume(!showVolume)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    showVolume ? 'bg-success' : 'bg-dark-border'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      showVolume ? 'translate-x-6' : ''
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* About Section */}
          <div>
            <h4 className="text-sm font-semibold text-dark-text mb-3 flex items-center gap-2">
              <span className="w-1 h-4 bg-primary rounded"></span>
              About
            </h4>
            <div className="ml-3 space-y-2 text-sm text-dark-textSecondary">
              <div className="flex justify-between py-1">
                <span>Version</span>
                <span className="text-dark-text">1.0.0</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Platform</span>
                <span className="text-dark-text">CryptoX Paper Trading</span>
              </div>
              <div className="flex justify-between py-1">
                <span>Starting Balance</span>
                <span className="text-dark-text">$10,000 USDT</span>
              </div>
            </div>
          </div>

          {/* Reset Settings */}
          <div className="pt-4 border-t border-dark-border">
            {!showResetConfirm ? (
              <button
                onClick={() => setShowResetConfirm(true)}
                className="w-full py-2 px-4 bg-danger/10 hover:bg-danger/20 text-danger rounded font-medium transition-colors"
              >
                Reset All Settings
              </button>
            ) : (
              <div className="space-y-2">
                <p className="text-sm text-dark-textSecondary text-center">
                  Are you sure? This will reset all settings to default.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowResetConfirm(false)}
                    className="flex-1 py-2 px-4 bg-dark-surface2 hover:bg-dark-border text-dark-text rounded font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleReset}
                    className="flex-1 py-2 px-4 bg-danger hover:bg-danger-hover text-white rounded font-medium transition-colors"
                  >
                    Confirm Reset
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-dark-border">
          <div className="flex items-center justify-center gap-2 text-xs text-dark-textSecondary">
            <Check className="w-4 h-4 text-success" />
            <span>Settings are saved automatically</span>
          </div>
        </div>
      </div>
    </div>
  );
}

