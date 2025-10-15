import { create } from 'zustand';
import { CryptoPrice, Order, Position, Balance, OrderBookEntry, Trade, OrderType, OrderSide } from '../types';
import { OrderMatchingEngine } from '../services/orderMatchingEngine';
import { useToastStore } from './useToastStore';
import { calculateLiquidationPrice, calculateROE, calculateMargin } from '../utils/tradingCalculations';
import { useTradingModeStore } from './useTradingModeStore';
import { firestoreService } from '../services/firestoreService';

interface TradingState {
  // Market data
  selectedSymbol: string;
  prices: Record<string, CryptoPrice>;
  orderBook: {
    bids: OrderBookEntry[];
    asks: OrderBookEntry[];
  };
  recentTrades: Trade[];
  
  // User data
  balances: Balance[];
  orders: Order[];
  positions: Position[];
  orderHistory: Order[];
  
  // UI State
  orderType: OrderType;
  orderSide: OrderSide;
  
  // Actions
  setSelectedSymbol: (symbol: string) => void;
  updatePrice: (symbol: string, data: CryptoPrice) => void;
  updateOrderBook: (bids: OrderBookEntry[], asks: OrderBookEntry[]) => void;
  addRecentTrade: (trade: Trade) => void;
  placeOrder: (order: Omit<Order, 'id' | 'timestamp' | 'filled' | 'status'>) => void;
  cancelOrder: (orderId: string) => void;
  setOrderType: (type: OrderType) => void;
  setOrderSide: (side: OrderSide) => void;
  executeOrder: (orderId: string, price: number) => void;
  updateBalance: (currency: string, amount: number) => void;
  checkPendingOrders: () => void;
}

export const useTradingStore = create<TradingState>((set, get) => ({
  // Initial state
  selectedSymbol: 'BTC-USDT',
  prices: {},
  orderBook: {
    bids: [],
    asks: [],
  },
  recentTrades: [],
  balances: [
    { currency: 'USDT', total: 10000, available: 10000, locked: 0 },
    { currency: 'BTC', total: 0, available: 0, locked: 0 },
    { currency: 'ETH', total: 0, available: 0, locked: 0 },
    { currency: 'SOL', total: 0, available: 0, locked: 0 },
    { currency: 'BNB', total: 0, available: 0, locked: 0 },
    { currency: 'XRP', total: 0, available: 0, locked: 0 },
    { currency: 'ADA', total: 0, available: 0, locked: 0 },
    { currency: 'DOGE', total: 0, available: 0, locked: 0 },
    { currency: 'AVAX', total: 0, available: 0, locked: 0 },
  ],
  orders: [],
  positions: [],
  orderHistory: [],
  orderType: 'limit',
  orderSide: 'buy',

  // Actions
  setSelectedSymbol: (symbol) => set({ selectedSymbol: symbol }),

  updatePrice: (symbol, data) => {
    set((state) => ({
      prices: { ...state.prices, [symbol]: data },
    }));
    
    // Update position P&L for this symbol
    set((state) => ({
      positions: state.positions.map(pos => {
        if (pos.symbol === symbol) {
          const currentPrice = data.price;
          const pnl = pos.side === 'long'
            ? (currentPrice - pos.entryPrice) * pos.amount
            : (pos.entryPrice - currentPrice) * pos.amount;
          const pnlPercent = pos.side === 'long'
            ? ((currentPrice - pos.entryPrice) / pos.entryPrice) * 100
            : ((pos.entryPrice - currentPrice) / pos.entryPrice) * 100;
          
          // Calculate ROE if leverage is present
          const roe = pos.leverage
            ? calculateROE(pos.entryPrice, currentPrice, pos.side, pos.leverage)
            : pnlPercent;
          
          return {
            ...pos,
            currentPrice,
            pnl,
            pnlPercent,
            roe,
            unrealizedPnl: pnl
          };
        }
        return pos;
      })
    }));
    
    // Check if any pending orders should be executed
    get().checkPendingOrders();
  },

  updateOrderBook: (bids, asks) =>
    set({ orderBook: { bids, asks } }),

  addRecentTrade: (trade) =>
    set((state) => ({
      recentTrades: [trade, ...state.recentTrades.slice(0, 49)],
    })),

  placeOrder: (orderData) => {
    const state = get();
    const currentPrice = state.prices[orderData.symbol]?.price || orderData.price;
    
    // Validate order liquidity for market orders
    if (orderData.type === 'market') {
      const validation = OrderMatchingEngine.validateOrderLiquidity(
        { ...orderData, id: '', timestamp: 0, filled: 0, status: 'pending' },
        state.orderBook
      );
      
      if (!validation.valid) {
        useToastStore.getState().addToast({
          type: 'error',
          title: 'Order Failed',
          message: validation.message,
        });
        return;
      }
      
      if (validation.message) {
        useToastStore.getState().addToast({
          type: 'info',
          title: 'Warning',
          message: validation.message,
          duration: 6000,
        });
      }
    }

    const order: Order = {
      ...orderData,
      id: `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
      filled: 0,
      status: 'pending',
    };

    const [baseCurrency, quoteCurrency] = orderData.symbol.split('-');
    
    // Get current trading mode settings
    const modeState = useTradingModeStore.getState();
    const isFutures = modeState.mode === 'futures';
    const leverage = isFutures ? modeState.leverage : 1;
    
    // Lock funds
    if (orderData.side === 'buy') {
      // For both spot and futures longs, we need quote currency (USDT)
      const positionValue = orderData.price * orderData.amount;
      const requiredAmount = isFutures ? positionValue / leverage : positionValue;
      const quoteBalance = state.balances.find(b => b.currency === quoteCurrency);
      
      if (!quoteBalance || quoteBalance.available < requiredAmount) {
        useToastStore.getState().addToast({
          type: 'error',
          title: 'Insufficient Balance',
          message: `You need ${requiredAmount.toFixed(2)} ${quoteCurrency} ${isFutures ? '(margin)' : ''} but only have ${quoteBalance?.available.toFixed(2) || 0} available.`,
        });
        return;
      }

      set((state) => ({
        balances: state.balances.map(b =>
          b.currency === quoteCurrency
            ? { ...b, available: b.available - requiredAmount, locked: b.locked + requiredAmount }
            : b
        ),
        orders: [...state.orders, order],
      }));

      // Save to Firestore
      firestoreService.saveOrder(order).catch(err => console.error('Failed to save order:', err));
      firestoreService.saveBalances(get().balances).catch(err => console.error('Failed to save balances:', err));

      // Show order placed notification
      useToastStore.getState().addToast({
        type: orderData.type === 'market' ? 'trade' : 'info',
        title: `${orderData.type === 'market' ? 'Market' : 'Limit'} ${isFutures ? 'Long' : 'Buy'} Order Placed`,
        message: `${orderData.amount.toFixed(6)} ${baseCurrency} at ${orderData.price.toFixed(2)} ${quoteCurrency}${isFutures ? ` (${leverage}x)` : ''}`,
      });

      // Auto-execute market orders
      if (orderData.type === 'market') {
        setTimeout(() => {
          const executionPrice = OrderMatchingEngine.getExecutionPrice(order, currentPrice, state.orderBook);
          get().executeOrder(order.id, executionPrice);
        }, 100);
      }
    } else {
      // SELL/SHORT
      if (isFutures) {
        // For futures shorts, we need margin (USDT), not the base currency
        const positionValue = orderData.price * orderData.amount;
        const requiredMargin = positionValue / leverage;
        const quoteBalance = state.balances.find(b => b.currency === quoteCurrency);
        
        if (!quoteBalance || quoteBalance.available < requiredMargin) {
          useToastStore.getState().addToast({
            type: 'error',
            title: 'Insufficient Margin',
            message: `You need ${requiredMargin.toFixed(2)} ${quoteCurrency} (margin) but only have ${quoteBalance?.available.toFixed(2) || 0} available.`,
          });
          return;
        }

        set((state) => ({
          balances: state.balances.map(b =>
            b.currency === quoteCurrency
              ? { ...b, available: b.available - requiredMargin, locked: b.locked + requiredMargin }
              : b
          ),
          orders: [...state.orders, order],
        }));

        // Save to Firestore
        firestoreService.saveOrder(order).catch(err => console.error('Failed to save order:', err));
        firestoreService.saveBalances(get().balances).catch(err => console.error('Failed to save balances:', err));

        // Show order placed notification
        useToastStore.getState().addToast({
          type: orderData.type === 'market' ? 'trade' : 'info',
          title: `${orderData.type === 'market' ? 'Market' : 'Limit'} Short Order Placed`,
          message: `${orderData.amount.toFixed(6)} ${baseCurrency} at ${orderData.price.toFixed(2)} ${quoteCurrency} (${leverage}x)`,
        });

        // Auto-execute market orders
        if (orderData.type === 'market') {
          setTimeout(() => {
            const executionPrice = OrderMatchingEngine.getExecutionPrice(order, currentPrice, state.orderBook);
            get().executeOrder(order.id, executionPrice);
          }, 100);
        }
      } else {
        // For spot sells, we need the base currency (BTC)
        const baseBalance = state.balances.find(b => b.currency === baseCurrency);
        
        if (!baseBalance || baseBalance.available < orderData.amount) {
          useToastStore.getState().addToast({
            type: 'error',
            title: 'Insufficient Balance',
            message: `You need ${orderData.amount.toFixed(6)} ${baseCurrency} but only have ${baseBalance?.available.toFixed(6) || 0} available.`,
          });
          return;
        }

        set((state) => ({
          balances: state.balances.map(b =>
            b.currency === baseCurrency
              ? { ...b, available: b.available - orderData.amount, locked: b.locked + orderData.amount }
              : b
          ),
          orders: [...state.orders, order],
        }));

        // Save to Firestore
        firestoreService.saveOrder(order).catch(err => console.error('Failed to save order:', err));
        firestoreService.saveBalances(get().balances).catch(err => console.error('Failed to save balances:', err));

        // Show order placed notification
        useToastStore.getState().addToast({
          type: orderData.type === 'market' ? 'trade' : 'info',
          title: `${orderData.type === 'market' ? 'Market' : 'Limit'} Sell Order Placed`,
          message: `${orderData.amount.toFixed(6)} ${baseCurrency} at ${orderData.price.toFixed(2)} ${quoteCurrency}`,
        });

        // Auto-execute market orders
        if (orderData.type === 'market') {
          setTimeout(() => {
            const executionPrice = OrderMatchingEngine.getExecutionPrice(order, currentPrice, state.orderBook);
            get().executeOrder(order.id, executionPrice);
          }, 100);
        }
      }
    }
  },

  checkPendingOrders: () => {
    const state = get();
    const pendingOrders = state.orders.filter(o => o.status === 'pending');

    pendingOrders.forEach((order) => {
      const currentPrice = state.prices[order.symbol]?.price;
      if (!currentPrice) return;

      // Check stop-limit orders
      if (order.type === 'stop-limit') {
        if (OrderMatchingEngine.shouldTriggerStopLimit(order, currentPrice)) {
          // Convert to limit order
          useToastStore.getState().addToast({
            type: 'info',
            title: 'Stop-Limit Triggered',
            message: `${order.side.toUpperCase()} order for ${order.symbol} activated at ${currentPrice.toFixed(2)}`,
          });
          
          // Update order type to limit
          set((state) => ({
            orders: state.orders.map(o =>
              o.id === order.id ? { ...o, type: 'limit' as OrderType } : o
            ),
          }));
        }
      }

      // Check limit orders
      if (order.type === 'limit') {
        if (OrderMatchingEngine.shouldExecuteLimitOrder(order, currentPrice)) {
          const executionPrice = OrderMatchingEngine.getExecutionPrice(
            order,
            currentPrice,
            state.orderBook
          );
          get().executeOrder(order.id, executionPrice);
        }
      }
    });
  },

  executeOrder: (orderId, executionPrice) => {
    const state = get();
    const order = state.orders.find(o => o.id === orderId);
    
    if (!order) return;

    const [baseCurrency, quoteCurrency] = order.symbol.split('-');
    const executedOrder = { ...order, filled: order.amount, status: 'filled' as const };

    // Show execution notification
    useToastStore.getState().addToast({
      type: 'success',
      title: 'Order Filled',
      message: `${order.side.toUpperCase()} ${order.amount.toFixed(6)} ${baseCurrency} at ${executionPrice.toFixed(2)} ${quoteCurrency}`,
    });

    if (order.side === 'buy') {
      // BUY execution - could be closing a SHORT or opening a LONG
      const modeState = useTradingModeStore.getState();
      const isFutures = modeState.mode === 'futures';
      const leverage = isFutures ? modeState.leverage : 1;
      const marginMode = isFutures ? modeState.marginMode : undefined;
      
      // Check if we're closing an existing SHORT position
      const existingShortPosition = state.positions.find(p => p.symbol === order.symbol && p.side === 'short');
      
      if (isFutures && existingShortPosition) {
        // CLOSING A SHORT POSITION (Futures)
        const positionValue = existingShortPosition.entryPrice * order.amount;
        const margin = existingShortPosition.margin || (positionValue / leverage);
        const pnl = (existingShortPosition.entryPrice - executionPrice) * order.amount; // For shorts: entry - exit
        const newAmount = existingShortPosition.amount - order.amount;
        
        // Unlock margin and apply P&L
        set((state) => ({
          balances: state.balances.map(b => {
            if (b.currency === quoteCurrency) {
              return {
                ...b,
                available: b.available + margin + pnl,
                total: b.total + pnl,
                locked: b.locked - margin,
              };
            }
            return b;
          }),
          orders: state.orders.filter(o => o.id !== orderId),
          orderHistory: [executedOrder, ...state.orderHistory],
        }));

        if (newAmount <= 0.00000001) {
          // Position fully closed
          useToastStore.getState().addToast({
            type: pnl >= 0 ? 'success' : 'error',
            title: 'Short Position Closed',
            message: `P&L: ${pnl >= 0 ? '+' : ''}${pnl.toFixed(2)} ${quoteCurrency}`,
            duration: 6000,
          });
          
          set((state) => ({
            positions: state.positions.filter(p => !(p.symbol === order.symbol && p.side === 'short')),
          }));
        } else {
          // Partial close
          set((state) => ({
            positions: state.positions.map(p =>
              p.symbol === order.symbol && p.side === 'short'
                ? { ...p, amount: newAmount, currentPrice: executionPrice }
                : p
            ),
          }));
        }
      } else if (isFutures && !existingShortPosition) {
        // OPENING A LONG POSITION (Futures) or adding to existing LONG
        const positionValue = executionPrice * order.amount;
        const requiredMargin = positionValue / leverage;
        
        // For futures, we keep the margin locked (it stays in the position)
        set((state) => ({
          balances: state.balances.map(b => {
            if (b.currency === quoteCurrency) {
              return {
                ...b,
                // Margin moves from 'locked' in order to 'locked' in position (stays locked)
                // No change to locked amount - it remains locked
              };
            }
            return b;
          }),
          orders: state.orders.filter(o => o.id !== orderId),
          orderHistory: [executedOrder, ...state.orderHistory],
        }));

        const existingLongPosition = state.positions.find(p => p.symbol === order.symbol && p.side === 'long');
        if (existingLongPosition) {
          const newAmount = existingLongPosition.amount + order.amount;
          const newEntryPrice = ((existingLongPosition.entryPrice * existingLongPosition.amount) + (executionPrice * order.amount)) / newAmount;
          const newMargin = (existingLongPosition.margin || 0) + requiredMargin;
          
          set((state) => ({
            positions: state.positions.map(p =>
              p.symbol === order.symbol && p.side === 'long'
                ? { ...p, amount: newAmount, entryPrice: newEntryPrice, currentPrice: executionPrice, margin: newMargin }
                : p
            ),
          }));
        } else {
          // Create new LONG position
          const margin = calculateMargin(order.amount, executionPrice, leverage);
          const liquidation = calculateLiquidationPrice(executionPrice, leverage, 'long', marginMode);
          
          set((state) => ({
            positions: [...state.positions, {
              symbol: order.symbol,
              amount: order.amount,
              entryPrice: executionPrice,
              currentPrice: executionPrice,
              pnl: 0,
              pnlPercent: 0,
              side: 'long',
              leverage: leverage,
              marginMode: marginMode,
              liquidationPrice: liquidation?.liquidationPrice,
              margin: margin,
              roe: 0,
              unrealizedPnl: 0,
            }],
          }));
        }
      } else {
        // SPOT BUY - unlock quote currency and add base currency
        set((state) => ({
          balances: state.balances.map(b => {
            if (b.currency === quoteCurrency) {
              const lockedAmount = order.price * order.amount;
              const actualCost = executionPrice * order.amount;
              return {
                ...b,
                locked: b.locked - lockedAmount,
                total: b.total - actualCost + lockedAmount,
              };
            } else if (b.currency === baseCurrency) {
              return {
                ...b,
                available: b.available + order.amount,
                total: b.total + order.amount,
              };
            }
            return b;
          }),
          orders: state.orders.filter(o => o.id !== orderId),
          orderHistory: [executedOrder, ...state.orderHistory],
        }));

        // Update or create LONG position (spot)
        const existingPosition = state.positions.find(p => p.symbol === order.symbol);
        if (existingPosition) {
          const newAmount = existingPosition.amount + order.amount;
          const newEntryPrice = ((existingPosition.entryPrice * existingPosition.amount) + (executionPrice * order.amount)) / newAmount;
          
          set((state) => ({
            positions: state.positions.map(p =>
              p.symbol === order.symbol
                ? { ...p, amount: newAmount, entryPrice: newEntryPrice, currentPrice: executionPrice }
                : p
            ),
          }));
        } else {
          set((state) => ({
            positions: [...state.positions, {
              symbol: order.symbol,
              amount: order.amount,
              entryPrice: executionPrice,
              currentPrice: executionPrice,
              pnl: 0,
              pnlPercent: 0,
              side: 'long',
            }],
          }));
        }
      }
    } else {
      // SELL execution - could be closing a LONG or opening a SHORT (futures)
      const modeState = useTradingModeStore.getState();
      const isFutures = modeState.mode === 'futures';
      const leverage = isFutures ? modeState.leverage : 1;
      const marginMode = isFutures ? modeState.marginMode : undefined;
      
      // Check if we're closing an existing LONG position
      const existingLongPosition = state.positions.find(p => p.symbol === order.symbol && p.side === 'long');
      
      if (isFutures && existingLongPosition) {
        // CLOSING A LONG POSITION (Futures)
        const positionValue = existingLongPosition.entryPrice * order.amount;
        const margin = existingLongPosition.margin || (positionValue / leverage);
        const pnl = (executionPrice - existingLongPosition.entryPrice) * order.amount;
        const newAmount = existingLongPosition.amount - order.amount;
        
        // Unlock margin and apply P&L
        set((state) => ({
          balances: state.balances.map(b => {
            if (b.currency === quoteCurrency) {
              return {
                ...b,
                available: b.available + margin + pnl,
                total: b.total + pnl,
                locked: b.locked - margin,
              };
            }
            return b;
          }),
          orders: state.orders.filter(o => o.id !== orderId),
          orderHistory: [executedOrder, ...state.orderHistory],
        }));

        if (newAmount <= 0.00000001) {
          // Position fully closed
          useToastStore.getState().addToast({
            type: pnl >= 0 ? 'success' : 'error',
            title: 'Long Position Closed',
            message: `P&L: ${pnl >= 0 ? '+' : ''}${pnl.toFixed(2)} ${quoteCurrency}`,
            duration: 6000,
          });
          
          set((state) => ({
            positions: state.positions.filter(p => !(p.symbol === order.symbol && p.side === 'long')),
          }));
        } else {
          // Partial close
          set((state) => ({
            positions: state.positions.map(p =>
              p.symbol === order.symbol && p.side === 'long'
                ? { ...p, amount: newAmount, currentPrice: executionPrice }
                : p
            ),
          }));
        }
      } else if (isFutures && !existingLongPosition) {
        // OPENING A SHORT POSITION (Futures)
        const positionValue = executionPrice * order.amount;
        const requiredMargin = positionValue / leverage;
        
        // For futures, we keep the margin locked (it stays in the position)
        set((state) => ({
          balances: state.balances.map(b => {
            if (b.currency === quoteCurrency) {
              return {
                ...b,
                // Margin moves from 'locked' in order to 'locked' in position (stays locked)
                // No change to locked amount - it remains locked
              };
            }
            return b;
          }),
          orders: state.orders.filter(o => o.id !== orderId),
          orderHistory: [executedOrder, ...state.orderHistory],
        }));

        // Create or update SHORT position
        const existingShortPosition = state.positions.find(p => p.symbol === order.symbol && p.side === 'short');
        if (existingShortPosition) {
          const newAmount = existingShortPosition.amount + order.amount;
          const newEntryPrice = ((existingShortPosition.entryPrice * existingShortPosition.amount) + (executionPrice * order.amount)) / newAmount;
          const newMargin = (existingShortPosition.margin || 0) + requiredMargin;
          
          set((state) => ({
            positions: state.positions.map(p =>
              p.symbol === order.symbol && p.side === 'short'
                ? { ...p, amount: newAmount, entryPrice: newEntryPrice, currentPrice: executionPrice, margin: newMargin }
                : p
            ),
          }));
        } else {
          // Calculate margin and liquidation for short
          const margin = calculateMargin(order.amount, executionPrice, leverage);
          const liquidation = calculateLiquidationPrice(executionPrice, leverage, 'short', marginMode);
          
          set((state) => ({
            positions: [...state.positions, {
              symbol: order.symbol,
              amount: order.amount,
              entryPrice: executionPrice,
              currentPrice: executionPrice,
              pnl: 0,
              pnlPercent: 0,
              side: 'short',
              leverage: leverage,
              marginMode: marginMode,
              liquidationPrice: liquidation?.liquidationPrice,
              margin: margin,
              roe: 0,
              unrealizedPnl: 0,
            }],
          }));
        }
      } else {
        // SPOT SELL - unlock base currency and add quote currency
        set((state) => ({
          balances: state.balances.map(b => {
            if (b.currency === baseCurrency) {
              return {
                ...b,
                locked: b.locked - order.amount,
                total: b.total - order.amount,
              };
            } else if (b.currency === quoteCurrency) {
              const proceeds = executionPrice * order.amount;
              return {
                ...b,
                available: b.available + proceeds,
                total: b.total + proceeds,
              };
            }
            return b;
          }),
          orders: state.orders.filter(o => o.id !== orderId),
          orderHistory: [executedOrder, ...state.orderHistory],
        }));

        // Update position (reduce long position in spot)
        const existingPosition = state.positions.find(p => p.symbol === order.symbol);
        if (existingPosition) {
          const newAmount = existingPosition.amount - order.amount;
          
          if (newAmount <= 0.00000001) {
            const finalPnl = (executionPrice - existingPosition.entryPrice) * existingPosition.amount;
            
            // Show position closed notification
            useToastStore.getState().addToast({
              type: finalPnl >= 0 ? 'success' : 'error',
              title: 'Position Closed',
              message: `P&L: ${finalPnl >= 0 ? '+' : ''}${finalPnl.toFixed(2)} ${quoteCurrency}`,
              duration: 6000,
            });
            
            set((state) => ({
              positions: state.positions.filter(p => p.symbol !== order.symbol),
            }));
          } else {
            set((state) => ({
              positions: state.positions.map(p =>
                p.symbol === order.symbol
                  ? { ...p, amount: newAmount, currentPrice: executionPrice }
                  : p
              ),
            }));
          }
        }
      }
    }
  },

  cancelOrder: (orderId) => {
    const state = get();
    const order = state.orders.find(o => o.id === orderId);
    
    if (!order) return;

    const [baseCurrency, quoteCurrency] = order.symbol.split('-');
    const cancelledOrder = { ...order, status: 'cancelled' as const };
    
    // Get current trading mode
    const modeState = useTradingModeStore.getState();
    const isFutures = modeState.mode === 'futures';
    const leverage = isFutures ? modeState.leverage : 1;

    // Show cancellation notification
    useToastStore.getState().addToast({
      type: 'info',
      title: 'Order Cancelled',
      message: `${order.side.toUpperCase()} ${order.amount.toFixed(6)} ${baseCurrency}`,
    });

    // Unlock funds
    if (order.side === 'buy') {
      // Both spot and futures longs lock quote currency
      const positionValue = order.price * order.amount;
      const lockedAmount = isFutures ? positionValue / leverage : positionValue;
      set((state) => ({
        balances: state.balances.map(b =>
          b.currency === quoteCurrency
            ? { ...b, available: b.available + lockedAmount, locked: b.locked - lockedAmount }
            : b
        ),
        orders: state.orders.filter(o => o.id !== orderId),
        orderHistory: [cancelledOrder, ...state.orderHistory],
      }));
    } else {
      // Sell/Short
      if (isFutures) {
        // Futures short locks quote currency (margin)
        const positionValue = order.price * order.amount;
        const lockedMargin = positionValue / leverage;
        set((state) => ({
          balances: state.balances.map(b =>
            b.currency === quoteCurrency
              ? { ...b, available: b.available + lockedMargin, locked: b.locked - lockedMargin }
              : b
          ),
          orders: state.orders.filter(o => o.id !== orderId),
          orderHistory: [cancelledOrder, ...state.orderHistory],
        }));
      } else {
        // Spot sell locks base currency
        set((state) => ({
          balances: state.balances.map(b =>
            b.currency === baseCurrency
              ? { ...b, available: b.available + order.amount, locked: b.locked - order.amount }
              : b
          ),
          orders: state.orders.filter(o => o.id !== orderId),
          orderHistory: [cancelledOrder, ...state.orderHistory],
        }));
      }
    }
  },

  setOrderType: (type) => set({ orderType: type }),
  setOrderSide: (side) => set({ orderSide: side }),
  
  updateBalance: (currency, amount) =>
    set((state) => ({
      balances: state.balances.map(b =>
        b.currency === currency
          ? { ...b, total: b.total + amount, available: b.available + amount }
          : b
      ),
    })),
}));
