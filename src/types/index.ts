export interface Price {
  symbol: string;
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
}

export interface OrderBookEntry {
  price: number;
  amount: number;
  total: number;
}

export interface OrderBook {
  symbol: string;
  bids: OrderBookEntry[];
  asks: OrderBookEntry[];
}

export interface Trade {
  id: string;
  symbol: string;
  price: number;
  amount: number;
  side: 'buy' | 'sell';
  timestamp: number;
}

export type OrderType = 'market' | 'limit' | 'stop-limit';
export type OrderSide = 'buy' | 'sell';

export interface Order {
  id: string;
  symbol: string;
  type: OrderType;
  side: OrderSide;
  price: number;
  amount: number;
  filled: number;
  status: 'pending' | 'filled' | 'cancelled' | 'partially-filled';
  timestamp: number;
  stopPrice?: number;
  triggered?: boolean;
  takeProfit?: number;
  stopLoss?: number;
}

export interface Position {
  id?: string;
  symbol: string;
  side: 'long' | 'short';
  amount: number;
  entryPrice: number;
  currentPrice: number;
  pnl: number;
  pnlPercent: number;
  leverage?: number;
  marginMode?: 'cross' | 'isolated';
  liquidationPrice?: number;
  margin?: number;
  roe?: number; // Return on Equity
  unrealizedPnl?: number;
}

export interface Balance {
  currency: string;
  available: number;
  locked: number;
  total: number;
}

export interface ChartData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface CryptoPrice {
  symbol: string;
  price: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  lastUpdate: number;
}

export interface CandleData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}
