import { Star, TrendingUp, Search } from 'lucide-react';
import { useState } from 'react';
import { useTradingStore } from '../store/useTradingStore';
import { useFavoritesStore } from '../store/useFavoritesStore';

const POPULAR_PAIRS = [
  'BTC-USDT',
  'ETH-USDT',
  'SOL-USDT',
  'BNB-USDT',
  'XRP-USDT',
  'ADA-USDT',
  'DOGE-USDT',
  'AVAX-USDT',
];

export default function MarketBar() {
  const { selectedSymbol, setSelectedSymbol, prices } = useTradingStore();
  const { favorites, toggleFavorite, isFavorite } = useFavoritesStore();
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const displayPairs = showFavoritesOnly
    ? POPULAR_PAIRS.filter((pair) => isFavorite(pair))
    : POPULAR_PAIRS;

  const filteredPairs = searchTerm
    ? displayPairs.filter((pair) =>
        pair.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : displayPairs;

  return (
    <div className="bg-dark-surface border-b border-dark-border overflow-x-auto">
      <div className="flex items-center h-12 px-4 gap-4 min-w-max">
        {/* Favorites Toggle */}
        <button
          onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
          className={`flex items-center gap-1 transition-colors ${
            showFavoritesOnly
              ? 'text-primary'
              : 'text-dark-textSecondary hover:text-dark-text'
          }`}
        >
          <Star className={`w-4 h-4 ${showFavoritesOnly ? 'fill-primary' : ''}`} />
          <span className="text-sm">Favorites</span>
        </button>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-dark-textSecondary" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search pairs..."
            className="bg-dark-surface2 border border-dark-border rounded pl-7 pr-3 py-1 text-xs focus:outline-none focus:border-primary w-32"
          />
        </div>

        <div className="h-6 w-px bg-dark-border" />

        <div className="flex items-center gap-4">
          {filteredPairs.map((pair) => {
            const priceData = prices[pair];
            const isSelected = selectedSymbol === pair;
            const changePercent = priceData?.change24h || 0;
            const isPositive = changePercent >= 0;

            return (
              <div key={pair} className="flex items-center gap-1">
                <button
                  onClick={() => toggleFavorite(pair)}
                  className="p-1 hover:bg-dark-surface2 rounded transition-colors"
                  title={isFavorite(pair) ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Star
                    className={`w-3 h-3 ${
                      isFavorite(pair)
                        ? 'fill-yellow-500 text-yellow-500'
                        : 'text-dark-textSecondary'
                    }`}
                  />
                </button>
                <button
                  onClick={() => setSelectedSymbol(pair)}
                  className={`flex items-center gap-2 px-2 py-1 rounded hover:bg-dark-surface2 transition-colors ${
                    isSelected ? 'bg-dark-surface2' : ''
                  }`}
                >
                  <div className="flex flex-col items-start">
                    <span
                      className={`text-sm font-medium ${
                        isSelected ? 'text-dark-text' : 'text-dark-textSecondary'
                      }`}
                    >
                      {pair.replace('-', '/')}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono">
                        {priceData?.price.toLocaleString('en-US', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        }) || '---'}
                      </span>
                      <span
                        className={`text-xs flex items-center gap-0.5 ${
                          isPositive ? 'text-success' : 'text-danger'
                        }`}
                      >
                        <TrendingUp className={`w-3 h-3 ${!isPositive ? 'rotate-180' : ''}`} />
                        {Math.abs(changePercent).toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


