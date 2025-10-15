import { useMemo } from 'react';
import { useTradingStore } from '../store/useTradingStore';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { format } from 'date-fns';

export default function PerformanceChart() {
  const { orderHistory, balances } = useTradingStore();

  const performanceData = useMemo(() => {
    const initialBalance = 10000;
    let currentBalance = initialBalance;
    const dataPoints: { time: number; balance: number; change: number }[] = [];

    // Add initial point
    dataPoints.push({
      time: Date.now() - 24 * 60 * 60 * 1000,
      balance: initialBalance,
      change: 0,
    });

    // Calculate balance after each trade
    const filledOrders = orderHistory
      .filter((o) => o.status === 'filled')
      .sort((a, b) => a.timestamp - b.timestamp);

    filledOrders.forEach((order, index) => {
      const [, quoteCurrency] = order.symbol.split('-');
      
      // Simplified P&L calculation
      if (order.side === 'buy') {
        currentBalance -= order.price * order.amount;
      } else {
        currentBalance += order.price * order.amount;
      }

      const change = ((currentBalance - initialBalance) / initialBalance) * 100;

      dataPoints.push({
        time: order.timestamp,
        balance: currentBalance,
        change,
      });
    });

    // Add current point
    const usdtBalance = balances.find((b) => b.currency === 'USDT');
    const currentTotal = usdtBalance?.total || initialBalance;
    const currentChange = ((currentTotal - initialBalance) / initialBalance) * 100;

    dataPoints.push({
      time: Date.now(),
      balance: currentTotal,
      change: currentChange,
    });

    return dataPoints;
  }, [orderHistory, balances]);

  const latestData = performanceData[performanceData.length - 1];
  const isProfit = latestData.change >= 0;
  const maxValue = Math.max(...performanceData.map((d) => d.balance));
  const minValue = Math.min(...performanceData.map((d) => d.balance));
  const range = maxValue - minValue || 1;

  return (
    <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Performance</h3>
        </div>
        <div className="flex items-center gap-2">
          {isProfit ? (
            <TrendingUp className="w-4 h-4 text-success" />
          ) : (
            <TrendingDown className="w-4 h-4 text-danger" />
          )}
          <span className={`text-sm font-medium ${isProfit ? 'text-success' : 'text-danger'}`}>
            {isProfit ? '+' : ''}
            {latestData.change.toFixed(2)}%
          </span>
        </div>
      </div>

      {/* Chart */}
      {performanceData.length > 1 ? (
        <div className="space-y-3">
          {/* Line Chart */}
          <div className="relative h-32 bg-dark-surface2 rounded p-2">
            <svg className="w-full h-full" preserveAspectRatio="none">
              {/* Grid lines */}
              <line
                x1="0"
                y1="50%"
                x2="100%"
                y2="50%"
                stroke="#2b2f36"
                strokeWidth="1"
                strokeDasharray="4"
              />

              {/* Performance line */}
              <polyline
                points={performanceData
                  .map((d, i) => {
                    const x = (i / (performanceData.length - 1)) * 100;
                    const y = ((maxValue - d.balance) / range) * 100;
                    return `${x},${y}`;
                  })
                  .join(' ')}
                fill="none"
                stroke={isProfit ? '#0ecb81' : '#f6465d'}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />

              {/* Area under line */}
              <polygon
                points={
                  performanceData
                    .map((d, i) => {
                      const x = (i / (performanceData.length - 1)) * 100;
                      const y = ((maxValue - d.balance) / range) * 100;
                      return `${x},${y}`;
                    })
                    .join(' ') +
                  ` 100,100 0,100`
                }
                fill={isProfit ? 'rgba(14, 203, 129, 0.1)' : 'rgba(246, 70, 93, 0.1)'}
              />
            </svg>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="bg-dark-surface2 rounded p-2">
              <div className="text-dark-textSecondary">Starting</div>
              <div className="font-mono font-medium">$10,000</div>
            </div>
            <div className="bg-dark-surface2 rounded p-2">
              <div className="text-dark-textSecondary">Current</div>
              <div className={`font-mono font-medium ${isProfit ? 'text-success' : 'text-danger'}`}>
                ${latestData.balance.toFixed(2)}
              </div>
            </div>
            <div className="bg-dark-surface2 rounded p-2">
              <div className="text-dark-textSecondary">Change</div>
              <div className={`font-mono font-medium ${isProfit ? 'text-success' : 'text-danger'}`}>
                {isProfit ? '+' : ''}${(latestData.balance - 10000).toFixed(2)}
              </div>
            </div>
          </div>

          {/* Recent Trades */}
          <div>
            <div className="text-xs text-dark-textSecondary mb-2">Recent Activity</div>
            <div className="space-y-1">
              {orderHistory
                .filter((o) => o.status === 'filled')
                .slice(-3)
                .reverse()
                .map((order) => {
                  const change = performanceData.find((d) => d.time >= order.timestamp);
                  return (
                    <div
                      key={order.id}
                      className="flex items-center justify-between text-xs bg-dark-surface2 rounded p-2"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-medium ${
                            order.side === 'buy' ? 'text-success' : 'text-danger'
                          }`}
                        >
                          {order.side.toUpperCase()}
                        </span>
                        <span>{order.symbol}</span>
                      </div>
                      <div className="text-dark-textSecondary">
                        {format(order.timestamp, 'HH:mm')}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-dark-textSecondary text-sm">
          <Activity className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>No trading activity yet</p>
          <p className="text-xs mt-1">Start trading to see your performance</p>
        </div>
      )}
    </div>
  );
}

