import { Order, OrderBookEntry } from '../types';

export class OrderMatchingEngine {
  // Check if a limit order should be executed based on current market price
  static shouldExecuteLimitOrder(order: Order, currentPrice: number): boolean {
    if (order.type !== 'limit') return false;
    
    if (order.side === 'buy') {
      // Buy limit orders execute when market price drops to or below the limit price
      return currentPrice <= order.price;
    } else {
      // Sell limit orders execute when market price rises to or above the limit price
      return currentPrice >= order.price;
    }
  }

  // Check if a stop-limit order should be triggered
  static shouldTriggerStopLimit(order: Order, currentPrice: number): boolean {
    if (order.type !== 'stop-limit' || !order.stopPrice) return false;
    
    if (order.side === 'buy') {
      // Buy stop-limit triggers when price rises to stop price
      return currentPrice >= order.stopPrice;
    } else {
      // Sell stop-limit triggers when price falls to stop price
      return currentPrice <= order.stopPrice;
    }
  }

  // Calculate execution price based on order book
  static getExecutionPrice(
    order: Order,
    currentPrice: number,
    orderBook: { bids: OrderBookEntry[]; asks: OrderBookEntry[] }
  ): number {
    if (order.type === 'market') {
      // Market orders execute at best available price
      if (order.side === 'buy') {
        return orderBook.asks[0]?.price || currentPrice;
      } else {
        return orderBook.bids[0]?.price || currentPrice;
      }
    } else if (order.type === 'limit') {
      // Limit orders execute at limit price or better
      return order.price;
    } else if (order.type === 'stop-limit') {
      // Stop-limit converts to limit order at limit price
      return order.price;
    }
    
    return currentPrice;
  }

  // Calculate slippage for market orders
  static calculateSlippage(
    order: Order,
    orderBook: { bids: OrderBookEntry[]; asks: OrderBookEntry[] }
  ): number {
    if (order.type !== 'market') return 0;

    const targetAmount = order.amount;
    let remainingAmount = targetAmount;
    let totalCost = 0;
    
    const levels = order.side === 'buy' ? orderBook.asks : orderBook.bids;
    
    for (const level of levels) {
      if (remainingAmount <= 0) break;
      
      const fillAmount = Math.min(remainingAmount, level.amount);
      totalCost += fillAmount * level.price;
      remainingAmount -= fillAmount;
    }
    
    if (remainingAmount > 0) {
      // Not enough liquidity
      return Infinity;
    }
    
    const averagePrice = totalCost / targetAmount;
    const midPrice = (orderBook.asks[0]?.price + orderBook.bids[0]?.price) / 2;
    
    return Math.abs((averagePrice - midPrice) / midPrice) * 100;
  }

  // Validate order against available liquidity
  static validateOrderLiquidity(
    order: Order,
    orderBook: { bids: OrderBookEntry[]; asks: OrderBookEntry[] }
  ): { valid: boolean; message?: string } {
    if (order.type !== 'market') {
      return { valid: true };
    }

    const levels = order.side === 'buy' ? orderBook.asks : orderBook.bids;
    const availableLiquidity = levels.reduce((sum, level) => sum + level.amount, 0);
    
    if (availableLiquidity < order.amount) {
      return {
        valid: false,
        message: `Insufficient liquidity. Only ${availableLiquidity.toFixed(4)} available.`,
      };
    }
    
    const slippage = this.calculateSlippage(order, orderBook);
    if (slippage > 2) {
      return {
        valid: true,
        message: `Warning: High slippage detected (${slippage.toFixed(2)}%). Consider using a limit order.`,
      };
    }
    
    return { valid: true };
  }
}

