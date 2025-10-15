import { Star } from 'lucide-react';
import { useTradingStore } from '../store/useTradingStore';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { useTradingModeStore } from '../store/useTradingModeStore';

export default function SymbolHeader() {
  const { selectedSymbol, prices } = useTradingStore();
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const { mode } = useTradingModeStore();
  
  const price = prices[selectedSymbol];
  if (!price) return null;

  const isNegative = price.change24h < 0;
  const favorite = isFavorite(selectedSymbol);
  const displaySymbol = selectedSymbol.replace('-', '');

  return (
    <div className="h-16 bg-dark-bg border-b border-dark-border flex items-center px-4 gap-6">
      {/* Symbol with Favorite Star */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => toggleFavorite(selectedSymbol)}
          className="transition-colors hover:scale-110"
        >
          <Star
            className={`w-5 h-5 ${
              favorite
                ? 'fill-primary text-primary'
                : 'text-dark-textSecondary hover:text-primary'
            }`}
          />
        </button>
        <img
          src={`https://cryptoicons.org/api/icon/btc/50`}
          alt={displaySymbol}
          className="w-6 h-6"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        <h1 className="text-xl font-bold text-dark-text whitespace-nowrap">{displaySymbol}</h1>
        <span className="text-xs px-2 py-0.5 bg-warning/10 text-warning rounded font-medium">
          {mode === 'futures' ? 'Perp' : 'Spot'}
        </span>
      </div>

      {/* Price and Change */}
      <div className="flex items-center gap-4">
        <span className={`text-2xl font-bold tabular-nums ${isNegative ? 'text-danger' : 'text-success'}`}>
          {price.price.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
        </span>
        <div className="flex items-center gap-2">
          <span className={`text-sm font-semibold ${isNegative ? 'text-danger' : 'text-success'}`}>
            {isNegative ? '' : '+'}{price.change24h.toFixed(2)}%
          </span>
          <span className={`text-sm font-medium ${isNegative ? 'text-danger' : 'text-success'}`}>
            {isNegative ? '' : '+'}{(price.price * price.change24h / 100).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

