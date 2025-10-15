// Trading calculation utilities

export interface LiquidationCalculation {
  liquidationPrice: number;
  distanceFromLiquidation: number;
  distancePercentage: number;
  riskLevel: 'safe' | 'warning' | 'danger';
}

/**
 * Calculate liquidation price for a futures position
 */
export function calculateLiquidationPrice(
  entryPrice: number,
  leverage: number,
  side: 'long' | 'short',
  marginMode: 'cross' | 'isolated' = 'cross',
  maintenanceMarginRate: number = 0.004 // 0.4% maintenance margin
): LiquidationCalculation {
  let liquidationPrice: number;
  
  if (marginMode === 'isolated') {
    // Isolated margin liquidation
    if (side === 'long') {
      // Long liquidation = Entry Price * (1 - 1/leverage + maintenance margin)
      liquidationPrice = entryPrice * (1 - 1/leverage + maintenanceMarginRate);
    } else {
      // Short liquidation = Entry Price * (1 + 1/leverage - maintenance margin)
      liquidationPrice = entryPrice * (1 + 1/leverage - maintenanceMarginRate);
    }
  } else {
    // Cross margin - more complex, simplified for now
    if (side === 'long') {
      liquidationPrice = entryPrice * (1 - 0.9/leverage);
    } else {
      liquidationPrice = entryPrice * (1 + 0.9/leverage);
    }
  }

  const distance = Math.abs(entryPrice - liquidationPrice);
  const distancePercentage = (distance / entryPrice) * 100;
  
  let riskLevel: 'safe' | 'warning' | 'danger' = 'safe';
  if (distancePercentage < 2) riskLevel = 'danger';
  else if (distancePercentage < 5) riskLevel = 'warning';
  
  return {
    liquidationPrice,
    distanceFromLiquidation: distance,
    distancePercentage,
    riskLevel
  };
}

/**
 * Calculate ROE (Return on Equity) for a position
 */
export function calculateROE(
  entryPrice: number,
  currentPrice: number,
  side: 'long' | 'short',
  leverage: number
): number {
  const priceChange = side === 'long' 
    ? (currentPrice - entryPrice) / entryPrice
    : (entryPrice - currentPrice) / entryPrice;
  
  return priceChange * leverage * 100;
}

/**
 * Calculate position margin
 */
export function calculateMargin(
  positionSize: number,
  entryPrice: number,
  leverage: number
): number {
  return (positionSize * entryPrice) / leverage;
}

/**
 * Calculate fees for an order
 */
export function calculateTradingFee(
  amount: number,
  price: number,
  feeRate: number = 0.0004 // 0.04% taker fee
): number {
  return amount * price * feeRate;
}

/**
 * Format number with appropriate decimals
 */
export function formatPrice(price: number, decimals: number = 2): string {
  return price.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

/**
 * Format percentage with color
 */
export function formatPercentage(value: number, decimals: number = 2): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(decimals)}%`;
}

/**
 * Calculate slippage for market orders
 */
export function calculateSlippage(
  orderAmount: number,
  orderBook: Array<{ price: number; amount: number }>,
  side: 'buy' | 'sell'
): { averagePrice: number; slippage: number; slippagePercent: number } {
  let remainingAmount = orderAmount;
  let totalCost = 0;
  let filled = 0;
  
  const book = side === 'buy' ? orderBook : [...orderBook].reverse();
  const firstPrice = book[0]?.price || 0;
  
  for (const level of book) {
    if (remainingAmount <= 0) break;
    
    const fillAmount = Math.min(remainingAmount, level.amount);
    totalCost += fillAmount * level.price;
    filled += fillAmount;
    remainingAmount -= fillAmount;
  }
  
  if (filled === 0) {
    return { averagePrice: firstPrice, slippage: 0, slippagePercent: 0 };
  }
  
  const averagePrice = totalCost / filled;
  const slippage = Math.abs(averagePrice - firstPrice);
  const slippagePercent = (slippage / firstPrice) * 100;
  
  return { averagePrice, slippage, slippagePercent };
}

