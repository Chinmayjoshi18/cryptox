import { X, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { OrderType, OrderSide } from '../types';

interface TradeConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  orderDetails: {
    symbol: string;
    type: OrderType;
    side: OrderSide;
    price: number;
    amount: number;
    total: number;
    stopPrice?: number;
  };
}

export default function TradeConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  orderDetails,
}: TradeConfirmationModalProps) {
  if (!isOpen) return null;

  const { symbol, type, side, price, amount, total, stopPrice } = orderDetails;
  const [baseCurrency, quoteCurrency] = symbol.split('-');

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-dark-surface border border-dark-border rounded-lg p-6 max-w-md w-full mx-4 shadow-2xl animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {side === 'buy' ? (
              <TrendingUp className="w-5 h-5 text-success" />
            ) : (
              <TrendingDown className="w-5 h-5 text-danger" />
            )}
            <h3 className="text-lg font-semibold">Confirm {side.toUpperCase()} Order</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-dark-surface2 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Warning Banner */}
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded p-3 mb-4 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-yellow-500 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-yellow-500">
            Please review your order details carefully before confirming.
          </div>
        </div>

        {/* Order Details */}
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center py-2 border-b border-dark-border">
            <span className="text-dark-textSecondary text-sm">Trading Pair</span>
            <span className="font-medium">{symbol}</span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-dark-border">
            <span className="text-dark-textSecondary text-sm">Order Type</span>
            <span className="font-medium capitalize">{type}</span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-dark-border">
            <span className="text-dark-textSecondary text-sm">Side</span>
            <span className={`font-medium uppercase ${side === 'buy' ? 'text-success' : 'text-danger'}`}>
              {side}
            </span>
          </div>

          {stopPrice && (
            <div className="flex justify-between items-center py-2 border-b border-dark-border">
              <span className="text-dark-textSecondary text-sm">Stop Price</span>
              <span className="font-mono font-medium">{stopPrice.toFixed(2)} {quoteCurrency}</span>
            </div>
          )}

          {type !== 'market' && (
            <div className="flex justify-between items-center py-2 border-b border-dark-border">
              <span className="text-dark-textSecondary text-sm">Limit Price</span>
              <span className="font-mono font-medium">{price.toFixed(2)} {quoteCurrency}</span>
            </div>
          )}

          <div className="flex justify-between items-center py-2 border-b border-dark-border">
            <span className="text-dark-textSecondary text-sm">Amount</span>
            <span className="font-mono font-medium">{amount.toFixed(8)} {baseCurrency}</span>
          </div>

          <div className="flex justify-between items-center py-2 bg-dark-surface2 rounded px-3">
            <span className="text-dark-text font-medium">Total</span>
            <span className="font-mono font-bold text-lg">{total.toFixed(2)} {quoteCurrency}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 bg-dark-surface2 hover:bg-dark-border text-dark-text rounded font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`flex-1 py-3 rounded font-medium transition-all shadow-lg ${
              side === 'buy'
                ? 'bg-success hover:bg-success-hover text-white'
                : 'bg-danger hover:bg-danger-hover text-white'
            }`}
          >
            Confirm {side === 'buy' ? 'Buy' : 'Sell'}
          </button>
        </div>

        {/* Footer Note */}
        <p className="text-xs text-dark-textSecondary text-center mt-4">
          {type === 'market'
            ? 'Market orders execute immediately at the best available price'
            : type === 'limit'
            ? 'Limit orders will execute when market price reaches your limit'
            : 'Stop-limit orders will convert to limit orders when stop price is reached'}
        </p>
      </div>
    </div>
  );
}

