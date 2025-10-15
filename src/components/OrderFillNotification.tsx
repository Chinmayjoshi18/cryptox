import { useEffect, useState } from 'react';
import { CheckCircle } from 'lucide-react';

interface OrderFillProps {
  show: boolean;
  symbol: string;
  side: 'buy' | 'sell';
  amount: number;
  price: number;
}

export default function OrderFillNotification({ show, symbol, side, amount, price }: OrderFillProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (show) {
      setVisible(true);
      const timer = setTimeout(() => setVisible(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [show]);

  if (!visible) return null;

  return (
    <div className="fixed top-20 right-4 z-50 animate-slide-in-right">
      <div className={`bg-dark-surface border-2 ${
        side === 'buy' ? 'border-success' : 'border-danger'
      } rounded-lg shadow-2xl p-4 min-w-[300px]`}>
        <div className="flex items-start gap-3">
          <CheckCircle className={`w-6 h-6 ${
            side === 'buy' ? 'text-success' : 'text-danger'
          }`} />
          <div className="flex-1">
            <h3 className="font-semibold text-dark-text mb-1">
              Order Filled!
            </h3>
            <div className="text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">Symbol:</span>
                <span className="font-medium">{symbol}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">Side:</span>
                <span className={`font-bold ${
                  side === 'buy' ? 'text-success' : 'text-danger'
                }`}>
                  {side.toUpperCase()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">Amount:</span>
                <span className="font-mono">{amount.toFixed(6)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-dark-textSecondary">Price:</span>
                <span className="font-mono">{price.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

