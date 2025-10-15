import { CryptoPrice, OrderBookEntry, Trade, CandleData } from '../types';

// Simulated WebSocket service for paper trading
class MarketDataService {
  private priceIntervals: Record<string, NodeJS.Timeout> = {};
  private orderBookIntervals: Record<string, NodeJS.Timeout> = {};
  private tradeIntervals: Record<string, NodeJS.Timeout> = {};
  
  // Base prices for different symbols
  private basePrices: Record<string, number> = {
    'BTC-USDT': 65000,
    'ETH-USDT': 3200,
    'SOL-USDT': 140,
    'BNB-USDT': 580,
    'XRP-USDT': 0.52,
    'ADA-USDT': 0.45,
    'DOGE-USDT': 0.12,
    'AVAX-USDT': 35,
  };

  private currentPrices: Record<string, CryptoPrice> = {};

  subscribeToPriceUpdates(
    symbol: string,
    callback: (data: CryptoPrice) => void
  ): () => void {
    // Initialize price data
    if (!this.currentPrices[symbol]) {
      const basePrice = this.basePrices[symbol] || 100;
      this.currentPrices[symbol] = {
        symbol,
        price: basePrice,
        change24h: (Math.random() - 0.5) * 10,
        high24h: basePrice * 1.05,
        low24h: basePrice * 0.95,
        volume24h: Math.random() * 1000000000,
        lastUpdate: Date.now(),
      };
    }

    // Send initial data
    callback(this.currentPrices[symbol]);

    // Simulate price updates
    this.priceIntervals[symbol] = setInterval(() => {
      const current = this.currentPrices[symbol];
      const volatility = 0.0003; // 0.03% per update
      const change = (Math.random() - 0.5) * 2 * volatility;
      const newPrice = current.price * (1 + change);

      this.currentPrices[symbol] = {
        ...current,
        price: newPrice,
        high24h: Math.max(current.high24h, newPrice),
        low24h: Math.min(current.low24h, newPrice),
        lastUpdate: Date.now(),
      };

      callback(this.currentPrices[symbol]);
    }, 1000);

    // Return unsubscribe function
    return () => {
      if (this.priceIntervals[symbol]) {
        clearInterval(this.priceIntervals[symbol]);
        delete this.priceIntervals[symbol];
      }
    };
  }

  subscribeToOrderBook(
    symbol: string,
    callback: (bids: OrderBookEntry[], asks: OrderBookEntry[]) => void
  ): () => void {
    const generateOrderBook = () => {
      const price = this.currentPrices[symbol]?.price || this.basePrices[symbol] || 100;
      const spread = price * 0.0001; // 0.01% spread

      const bids: OrderBookEntry[] = [];
      const asks: OrderBookEntry[] = [];

      // Generate 20 levels
      for (let i = 0; i < 20; i++) {
        const bidPrice = price - spread - (i * spread * 0.5);
        const askPrice = price + spread + (i * spread * 0.5);
        const bidAmount = Math.random() * 10;
        const askAmount = Math.random() * 10;

        bids.push({
          price: bidPrice,
          amount: bidAmount,
          total: bidPrice * bidAmount,
        });

        asks.push({
          price: askPrice,
          amount: askAmount,
          total: askPrice * askAmount,
        });
      }

      return { bids, asks };
    };

    // Send initial data
    const { bids, asks } = generateOrderBook();
    callback(bids, asks);

    // Update order book periodically
    this.orderBookIntervals[symbol] = setInterval(() => {
      const { bids, asks } = generateOrderBook();
      callback(bids, asks);
    }, 500);

    return () => {
      if (this.orderBookIntervals[symbol]) {
        clearInterval(this.orderBookIntervals[symbol]);
        delete this.orderBookIntervals[symbol];
      }
    };
  }

  subscribeToTrades(
    symbol: string,
    callback: (trade: Trade) => void
  ): () => void {
    const generateTrade = () => {
      const price = this.currentPrices[symbol]?.price || this.basePrices[symbol] || 100;
      const trade: Trade = {
        id: `trade_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        symbol: symbol,
        timestamp: Date.now(),
        price: price * (1 + (Math.random() - 0.5) * 0.001),
        amount: Math.random() * 5,
        side: Math.random() > 0.5 ? 'buy' : 'sell',
      };
      return trade;
    };

    // Generate some initial trades
    for (let i = 0; i < 10; i++) {
      const trade = generateTrade();
      trade.timestamp = Date.now() - (10 - i) * 1000; // Spread over last 10 seconds
      callback(trade);
    }

    // Generate trades at random intervals
    const scheduleNextTrade = () => {
      const delay = 500 + Math.random() * 2000; // 0.5-2.5 seconds
      this.tradeIntervals[symbol] = setTimeout(() => {
        callback(generateTrade());
        scheduleNextTrade();
      }, delay);
    };

    scheduleNextTrade();

    return () => {
      if (this.tradeIntervals[symbol]) {
        clearTimeout(this.tradeIntervals[symbol]);
        delete this.tradeIntervals[symbol];
      }
    };
  }

  // Generate historical candle data
  generateCandleData(symbol: string, interval: string = '1m', limit: number = 100): CandleData[] {
    const basePrice = this.basePrices[symbol] || 100;
    const candles: CandleData[] = [];
    const now = Date.now();
    const intervalMs = 60000; // 1 minute

    let price = basePrice * 0.98; // Start slightly lower

    for (let i = limit - 1; i >= 0; i--) {
      const time = now - (i * intervalMs);
      const volatility = 0.002;
      const change = (Math.random() - 0.5) * volatility;
      const open = price;
      const close = price * (1 + change);
      const high = Math.max(open, close) * (1 + Math.random() * volatility);
      const low = Math.min(open, close) * (1 - Math.random() * volatility);
      const volume = Math.random() * 100;

      candles.push({
        time: Math.floor(time / 1000),
        open,
        high,
        low,
        close,
        volume,
      });

      price = close;
    }

    return candles;
  }

  cleanup() {
    Object.values(this.priceIntervals).forEach(interval => clearInterval(interval));
    Object.values(this.orderBookIntervals).forEach(interval => clearInterval(interval));
    Object.values(this.tradeIntervals).forEach(interval => clearTimeout(interval));
    this.priceIntervals = {};
    this.orderBookIntervals = {};
    this.tradeIntervals = {};
  }
}

export const marketDataService = new MarketDataService();
