import { useTradingStore } from '../store/useTradingStore';

const TICKER_SYMBOLS = ['BTC-USDT', 'ETH-USDT', 'SOL-USDT', 'BNB-USDT', 'XRP-USDT', 'ADA-USDT'];

export default function TickerBar() {
  const { prices, setSelectedSymbol } = useTradingStore();

  return (
    <div className="h-8 bg-dark-bg border-b border-dark-border flex items-center px-4 gap-6 overflow-x-auto scrollbar-thin">
      {TICKER_SYMBOLS.map((symbol) => {
        const price = prices[symbol];
        if (!price) return null;

        const isNegative = price.change24h < 0;
        const displaySymbol = symbol.replace('-', '');

        return (
          <button
            key={symbol}
            onClick={() => setSelectedSymbol(symbol)}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity shrink-0"
          >
            <span className="text-xs font-medium text-dark-text">{displaySymbol}</span>
            <span className={`text-xs font-semibold ${isNegative ? 'text-danger' : 'text-success'}`}>
              {isNegative ? '' : '+'}{price.change24h.toFixed(2)}%
            </span>
          </button>
        );
      })}
    </div>
  );
}

