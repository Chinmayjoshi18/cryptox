import { AlertTriangle } from 'lucide-react';
import { useTradingStore } from '../store/useTradingStore';
import { useTradingModeStore } from '../store/useTradingModeStore';

export default function LiquidationWarning() {
  const { positions, prices } = useTradingStore();
  const { mode } = useTradingModeStore();

  if (mode !== 'futures') return null;

  // Find positions that are close to liquidation (within 10% of liquidation price)
  const dangerousPositions = positions.filter((position) => {
    const priceData = prices[position.symbol];
    if (!priceData || !position.liquidationPrice) return false;

    const currentPrice = priceData.price;
    const liquidationPrice = position.liquidationPrice;

    if (position.side === 'long') {
      // For long positions, danger when price is falling towards liquidation
      const percentFromLiquidation = ((currentPrice - liquidationPrice) / liquidationPrice) * 100;
      return percentFromLiquidation < 10 && percentFromLiquidation > 0;
    } else {
      // For short positions, danger when price is rising towards liquidation
      const percentFromLiquidation = ((liquidationPrice - currentPrice) / currentPrice) * 100;
      return percentFromLiquidation < 10 && percentFromLiquidation > 0;
    }
  });

  if (dangerousPositions.length === 0) return null;

  return (
    <div className="fixed bottom-24 right-6 z-50 max-w-sm">
      {dangerousPositions.map((position) => {
        const priceData = prices[position.symbol];
        const currentPrice = priceData?.price || 0;
        const liquidationPrice = position.liquidationPrice || 0;
        
        let percentFromLiquidation = 0;
        if (position.side === 'long') {
          percentFromLiquidation = ((currentPrice - liquidationPrice) / liquidationPrice) * 100;
        } else {
          percentFromLiquidation = ((liquidationPrice - currentPrice) / currentPrice) * 100;
        }

        return (
          <div
            key={position.id}
            className="bg-danger/10 border-2 border-danger rounded-lg p-4 mb-3 backdrop-blur-sm animate-pulse shadow-lg"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-danger flex-shrink-0 animate-bounce" />
              <div className="flex-1">
                <div className="font-bold text-danger mb-1 flex items-center gap-2">
                  ⚠️ Liquidation Warning
                </div>
                <p className="text-sm text-dark-text mb-2">
                  Your <span className="font-semibold">{position.side.toUpperCase()}</span> position on{' '}
                  <span className="font-semibold">{position.symbol}</span> is close to liquidation!
                </p>
                <div className="text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-dark-textSecondary">Current Price:</span>
                    <span className="font-mono font-semibold">${currentPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-textSecondary">Liquidation Price:</span>
                    <span className="font-mono font-semibold text-danger">${liquidationPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-textSecondary">Distance:</span>
                    <span className="font-mono font-semibold text-warning">
                      {percentFromLiquidation.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-textSecondary">At Risk:</span>
                    <span className="font-mono font-semibold text-danger">
                      ${position.margin?.toFixed(2)}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-dark-textSecondary mt-2 italic">
                  Consider closing your position or adding more margin
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

