import { useTradingStore } from '../store/useTradingStore';
import { useTradingModeStore } from '../store/useTradingModeStore';
import { TrendingUp, TrendingDown, X, AlertTriangle } from 'lucide-react';

export default function EnhancedPositionsPanel() {
  const { positions, prices, placeOrder } = useTradingStore();
  const { mode } = useTradingModeStore();

  const handleClosePosition = (symbol: string, amount: number, side: 'long' | 'short') => {
    const currentPrice = prices[symbol]?.price || 0;
    // To close a long, we sell. To close a short, we buy
    placeOrder({
      symbol,
      type: 'market',
      side: side === 'long' ? 'sell' : 'buy',
      price: currentPrice,
      amount,
    });
  };

  const getRiskColor = (liquidationPrice: number | undefined, currentPrice: number, side: 'long' | 'short') => {
    if (!liquidationPrice) return 'text-dark-textSecondary';
    
    const distance = side === 'long'
      ? ((currentPrice - liquidationPrice) / currentPrice) * 100
      : ((liquidationPrice - currentPrice) / currentPrice) * 100;
    
    if (distance < 2) return 'text-danger';
    if (distance < 5) return 'text-warning';
    return 'text-success';
  };

  if (positions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-dark-textSecondary">
        <TrendingUp className="w-12 h-12 mb-2 opacity-50" />
        <p className="text-sm">No open positions</p>
        <p className="text-xs mt-1">Your positions will appear here</p>
      </div>
    );
  }

  return (
    <div className="overflow-auto h-full">
      <table className="w-full text-xs">
        <thead className="sticky top-0 bg-dark-surface">
          <tr className="text-left text-dark-textSecondary border-b border-dark-border">
            <th className="px-4 py-2">Symbol</th>
            <th className="px-4 py-2">Side</th>
            <th className="px-4 py-2">Size</th>
            <th className="px-4 py-2">Entry Price</th>
            <th className="px-4 py-2">Mark Price</th>
            {mode === 'futures' && (
              <>
                <th className="px-4 py-2">Liq. Price</th>
                <th className="px-4 py-2">Margin</th>
                <th className="px-4 py-2">ROE</th>
              </>
            )}
            <th className="px-4 py-2">PnL (USDT)</th>
            <th className="px-4 py-2">PnL %</th>
            <th className="px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {positions.map((position) => {
            const isProfit = position.pnl >= 0;
            const riskColor = getRiskColor(position.liquidationPrice, position.currentPrice, position.side);
            
            return (
              <tr
                key={position.symbol}
                className="border-b border-dark-border hover:bg-dark-surface2 transition-colors"
              >
                <td className="px-4 py-2 font-medium">{position.symbol}</td>
                <td className="px-4 py-2">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold ${
                    position.side === 'long' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                  }`}>
                    {position.side === 'long' ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {position.side.toUpperCase()}
                    {position.leverage && mode === 'futures' && ` ${position.leverage}x`}
                  </span>
                </td>
                <td className="px-4 py-2 font-mono">{position.amount.toFixed(4)}</td>
                <td className="px-4 py-2 font-mono">{position.entryPrice.toFixed(2)}</td>
                <td className="px-4 py-2 font-mono font-semibold">{position.currentPrice.toFixed(2)}</td>
                
                {mode === 'futures' && (
                  <>
                    <td className={`px-4 py-2 font-mono ${riskColor}`}>
                      {position.liquidationPrice ? (
                        <div className="flex items-center gap-1">
                          {riskColor === 'text-danger' && <AlertTriangle className="w-3 h-3" />}
                          {position.liquidationPrice.toFixed(2)}
                          {(() => {
                            const priceData = prices[position.symbol];
                            if (!priceData) return null;
                            const currentPrice = priceData.price;
                            const liquidationPrice = position.liquidationPrice;
                            let percentFromLiquidation = 0;
                            
                            if (position.side === 'long') {
                              percentFromLiquidation = ((currentPrice - liquidationPrice) / liquidationPrice) * 100;
                            } else {
                              percentFromLiquidation = ((liquidationPrice - currentPrice) / currentPrice) * 100;
                            }
                            
                            if (percentFromLiquidation < 10 && percentFromLiquidation > 0) {
                              return <span className="text-danger animate-pulse ml-1">⚠️</span>;
                            }
                            return null;
                          })()}
                        </div>
                      ) : '--'}
                    </td>
                    <td className="px-4 py-2 font-mono text-dark-textSecondary">
                      {position.margin ? position.margin.toFixed(2) : '--'}
                    </td>
                    <td className="px-4 py-2">
                      <span className={`font-mono font-bold ${
                        (position.roe || 0) >= 0 ? 'text-success' : 'text-danger'
                      }`}>
                        {(position.roe || 0) >= 0 ? '+' : ''}{(position.roe || 0).toFixed(2)}%
                      </span>
                    </td>
                  </>
                )}
                
                <td className="px-4 py-2">
                  <span className={`font-mono font-bold ${isProfit ? 'text-success' : 'text-danger'}`}>
                    {isProfit ? '+' : ''}{position.pnl.toFixed(2)}
                  </span>
                </td>
                <td className="px-4 py-2">
                  <span className={`font-mono font-bold ${isProfit ? 'text-success' : 'text-danger'}`}>
                    {isProfit ? '+' : ''}{position.pnlPercent.toFixed(2)}%
                  </span>
                </td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => handleClosePosition(position.symbol, position.amount, position.side)}
                    className="flex items-center gap-1 px-3 py-1 bg-danger/10 hover:bg-danger/20 text-danger rounded transition-colors text-xs font-medium"
                    title="Close Position"
                  >
                    <X className="w-3 h-3" />
                    Close
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      
      {/* Summary */}
      <div className="sticky bottom-0 bg-dark-surface border-t border-dark-border p-4">
        <div className="grid grid-cols-3 gap-4 text-xs">
          <div>
            <div className="text-dark-textSecondary mb-1">Total Positions</div>
            <div className="font-semibold">{positions.length}</div>
          </div>
          <div>
            <div className="text-dark-textSecondary mb-1">Total Unrealized PnL</div>
            <div className={`font-mono font-bold ${
              positions.reduce((sum, p) => sum + p.pnl, 0) >= 0 ? 'text-success' : 'text-danger'
            }`}>
              {positions.reduce((sum, p) => sum + p.pnl, 0) >= 0 ? '+' : ''}
              {positions.reduce((sum, p) => sum + p.pnl, 0).toFixed(2)} USDT
            </div>
          </div>
          {mode === 'futures' && (
            <div>
              <div className="text-dark-textSecondary mb-1">Total Margin Used</div>
              <div className="font-mono font-semibold">
                {positions.reduce((sum, p) => sum + (p.margin || 0), 0).toFixed(2)} USDT
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

