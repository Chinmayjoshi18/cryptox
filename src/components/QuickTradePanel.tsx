import { useState } from 'react';
import { Zap, TrendingUp, TrendingDown } from 'lucide-react';
import { useTradingStore } from '../store/useTradingStore';
import { useSettingsStore } from '../store/useSettingsStore';

export default function QuickTradePanel() {
  const { selectedSymbol, prices, balances, placeOrder } = useTradingStore();
  const confirmOrders = useSettingsStore((state) => state.confirmOrders);
  const [quickAmount, setQuickAmount] = useState('0.01');

  const currentPrice = prices[selectedSymbol]?.price || 0;
  const [baseCurrency, quoteCurrency] = selectedSymbol.split('-');
  const baseBalance = balances.find((b) => b.currency === baseCurrency);
  const quoteBalance = balances.find((b) => b.currency === quoteCurrency);

  const quickBuy = () => {
    const amount = parseFloat(quickAmount);
    if (!amount || amount <= 0) return;

    placeOrder({
      symbol: selectedSymbol,
      type: 'market',
      side: 'buy',
      price: currentPrice,
      amount,
    });
  };

  const quickSell = () => {
    const amount = parseFloat(quickAmount);
    if (!amount || amount <= 0) return;

    placeOrder({
      symbol: selectedSymbol,
      type: 'market',
      side: 'sell',
      price: currentPrice,
      amount,
    });
  };

  const presetAmounts = [0.01, 0.05, 0.1, 0.5];

  return (
    <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-5 h-5 text-yellow-500" />
        <h3 className="font-semibold">Quick Trade</h3>
        <span className="text-xs bg-yellow-500/20 text-yellow-500 px-2 py-0.5 rounded-full">
          INSTANT
        </span>
      </div>

      <div className="space-y-3">
        {/* Quick Amount Selection */}
        <div>
          <label className="text-xs text-dark-textSecondary mb-2 block">
            Quick Amount ({baseCurrency})
          </label>
          <div className="grid grid-cols-4 gap-2 mb-2">
            {presetAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => setQuickAmount(amount.toString())}
                className={`py-2 rounded text-xs font-medium transition-colors ${
                  quickAmount === amount.toString()
                    ? 'bg-primary text-white'
                    : 'bg-dark-surface2 hover:bg-dark-border'
                }`}
              >
                {amount}
              </button>
            ))}
          </div>
          <input
            type="number"
            value={quickAmount}
            onChange={(e) => setQuickAmount(e.target.value)}
            placeholder="Custom amount"
            className="w-full bg-dark-surface2 border border-dark-border rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
            step="0.001"
          />
        </div>

        {/* Market Price Display */}
        <div className="bg-dark-surface2 rounded p-3">
          <div className="text-xs text-dark-textSecondary mb-1">Market Price</div>
          <div className="text-lg font-mono font-bold">
            {currentPrice.toLocaleString('en-US', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{' '}
            {quoteCurrency}
          </div>
          <div className="text-xs text-dark-textSecondary mt-1">
            Total: {(currentPrice * parseFloat(quickAmount || '0')).toFixed(2)} {quoteCurrency}
          </div>
        </div>

        {/* Balances */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-dark-surface2 rounded p-2">
            <div className="text-dark-textSecondary">Available {baseCurrency}</div>
            <div className="font-mono font-medium">{baseBalance?.available.toFixed(6) || '0'}</div>
          </div>
          <div className="bg-dark-surface2 rounded p-2">
            <div className="text-dark-textSecondary">Available {quoteCurrency}</div>
            <div className="font-mono font-medium">{quoteBalance?.available.toFixed(2) || '0'}</div>
          </div>
        </div>

        {/* Quick Trade Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={quickBuy}
            disabled={!quickAmount || parseFloat(quickAmount) <= 0}
            className="flex items-center justify-center gap-2 py-3 bg-success hover:bg-success-hover text-white rounded font-medium transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <TrendingUp className="w-4 h-4" />
            Quick Buy
          </button>
          <button
            onClick={quickSell}
            disabled={!quickAmount || parseFloat(quickAmount) <= 0}
            className="flex items-center justify-center gap-2 py-3 bg-danger hover:bg-danger-hover text-white rounded font-medium transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <TrendingDown className="w-4 h-4" />
            Quick Sell
          </button>
        </div>

        {/* Warning */}
        {!confirmOrders && (
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded p-2 text-xs text-yellow-500">
            ⚡ No confirmation - Orders execute instantly!
          </div>
        )}

        {/* Info */}
        <p className="text-xs text-dark-textSecondary text-center">
          Market orders execute immediately at best available price
        </p>
      </div>
    </div>
  );
}

