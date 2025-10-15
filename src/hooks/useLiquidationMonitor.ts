import { useEffect } from 'react';
import { useTradingStore } from '../store/useTradingStore';
import { useTradingModeStore } from '../store/useTradingModeStore';
import { useToastStore } from '../store/useToastStore';

/**
 * Hook to monitor positions and trigger liquidation when price reaches liquidation price
 */
export function useLiquidationMonitor() {
  const { positions, prices, closePosition } = useTradingStore();
  const { mode } = useTradingModeStore();
  const { addToast } = useToastStore();

  useEffect(() => {
    if (mode !== 'futures') return;

    // Check each position for liquidation
    const checkLiquidations = () => {
      positions.forEach((position) => {
        const priceData = prices[position.symbol];
        if (!priceData || !position.liquidationPrice) return;

        const currentPrice = priceData.price;
        const shouldLiquidate = 
          (position.side === 'long' && currentPrice <= position.liquidationPrice) ||
          (position.side === 'short' && currentPrice >= position.liquidationPrice);

        if (shouldLiquidate) {
          // Liquidate the position
          liquidatePosition(position.id);
        }
      });
    };

    const liquidatePosition = (positionId: string) => {
      const position = positions.find(p => p.id === positionId);
      if (!position) return;

      // Close position at liquidation price (user loses their margin)
      closePosition(positionId, position.liquidationPrice!);

      // Show liquidation notification
      addToast({
        type: 'error',
        title: '⚠️ Position Liquidated!',
        message: `Your ${position.side.toUpperCase()} position for ${position.symbol} was liquidated at ${position.liquidationPrice!.toFixed(2)}. Margin lost: $${position.margin?.toFixed(2)}`,
        duration: 10000,
      });

      // Play sound or additional effects could be added here
    };

    // Check every 500ms for liquidations
    const interval = setInterval(checkLiquidations, 500);

    return () => clearInterval(interval);
  }, [positions, prices, mode, closePosition, addToast]);
}

