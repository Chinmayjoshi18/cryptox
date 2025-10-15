import { useTradingStore } from '../store/useTradingStore';
import { format } from 'date-fns';
import { X } from 'lucide-react';

interface OrdersPanelProps {
  showHistory: boolean;
}

export default function OrdersPanel({ showHistory }: OrdersPanelProps) {
  const { orders, orderHistory, cancelOrder } = useTradingStore();

  const displayOrders = showHistory ? orderHistory : orders;

  if (displayOrders.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-dark-textSecondary">
        <div className="text-center">
          <p className="text-sm">No {showHistory ? 'order history' : 'open orders'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-auto h-full">
      <table className="w-full text-xs">
        <thead className="sticky top-0 bg-dark-surface">
          <tr className="text-left text-dark-textSecondary border-b border-dark-border">
            <th className="px-4 py-2">Time</th>
            <th className="px-4 py-2">Symbol</th>
            <th className="px-4 py-2">Type</th>
            <th className="px-4 py-2">Side</th>
            <th className="px-4 py-2">Price</th>
            <th className="px-4 py-2">Amount</th>
            <th className="px-4 py-2">Filled</th>
            <th className="px-4 py-2">Status</th>
            {!showHistory && <th className="px-4 py-2">Action</th>}
          </tr>
        </thead>
        <tbody>
          {displayOrders.map((order) => (
            <tr
              key={order.id}
              className="border-b border-dark-border hover:bg-dark-surface2"
            >
              <td className="px-4 py-2">
                {format(order.timestamp, 'MM/dd HH:mm:ss')}
              </td>
              <td className="px-4 py-2">{order.symbol}</td>
              <td className="px-4 py-2 capitalize">{order.type}</td>
              <td className="px-4 py-2">
                <span
                  className={order.side === 'buy' ? 'text-success' : 'text-danger'}
                >
                  {order.side.toUpperCase()}
                </span>
              </td>
              <td className="px-4 py-2 font-mono">
                {order.price.toFixed(2)}
              </td>
              <td className="px-4 py-2 font-mono">
                {order.amount.toFixed(6)}
              </td>
              <td className="px-4 py-2 font-mono">
                {order.filled.toFixed(6)}
              </td>
              <td className="px-4 py-2">
                <span
                  className={`px-2 py-0.5 rounded text-xs ${
                    order.status === 'filled'
                      ? 'bg-success-bg text-success'
                      : order.status === 'cancelled'
                      ? 'bg-dark-surface2 text-dark-textSecondary'
                      : 'bg-primary/10 text-primary'
                  }`}
                >
                  {order.status}
                </span>
              </td>
              {!showHistory && (
                <td className="px-4 py-2">
                  <button
                    onClick={() => cancelOrder(order.id)}
                    className="text-danger hover:bg-danger-bg p-1 rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


