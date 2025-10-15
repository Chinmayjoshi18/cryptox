import { useTradingStore } from '../store/useTradingStore';
import { useTradingModeStore } from '../store/useTradingModeStore';
import { TrendingUp } from 'lucide-react';

export default function MarketStatsBar() {
  const { selectedSymbol, prices } = useTradingStore();
  const { mode } = useTradingModeStore();
  
  const price = prices[selectedSymbol];
  if (!price) return null;

  const [baseCurrency] = selectedSymbol.split('-');

  // Mock funding rate and open interest for futures
  const fundingRate = 0.00122;
  const countdown = '05:45:28';
  const openInterest = '49,944.955';

  return (
    <div className="h-10 bg-dark-surface border-b border-dark-border flex items-center px-4 gap-6 text-xs overflow-x-auto scrollbar-thin">
      {/* Mark Price */}
      <div className="flex flex-col shrink-0">
        <span className="text-dark-textSecondary text-[10px]">Mark</span>
        <span className="font-mono font-semibold text-dark-text">
          {price.price.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
        </span>
      </div>

      {/* Index Price */}
      <div className="flex flex-col shrink-0">
        <span className="text-dark-textSecondary text-[10px]">Index</span>
        <span className="font-mono font-semibold text-dark-text">
          {(price.price * 1.0001).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
        </span>
      </div>

      {/* Funding Rate (Futures only) */}
      {mode === 'futures' && (
        <div className="flex flex-col shrink-0">
          <span className="text-dark-textSecondary text-[10px]">Funding (8h) / Countdown</span>
          <div className="flex items-center gap-2">
            <span className="font-mono font-semibold text-warning">
              {(fundingRate * 100).toFixed(5)}%
            </span>
            <span className="text-dark-textSecondary text-[10px]">/</span>
            <span className="font-mono text-dark-textSecondary">
              {countdown}
            </span>
          </div>
        </div>
      )}

      {/* 24h High */}
      <div className="flex flex-col shrink-0">
        <span className="text-dark-textSecondary text-[10px]">24h High</span>
        <span className="font-mono font-semibold text-dark-text">
          {price.high24h.toLocaleString('en-US', { maximumFractionDigits: 1 })}
        </span>
      </div>

      {/* 24h Low */}
      <div className="flex flex-col shrink-0">
        <span className="text-dark-textSecondary text-[10px]">24h Low</span>
        <span className="font-mono font-semibold text-dark-text">
          {price.low24h.toLocaleString('en-US', { maximumFractionDigits: 1 })}
        </span>
      </div>

      {/* 24h Volume (BTC) */}
      <div className="flex flex-col shrink-0">
        <span className="text-dark-textSecondary text-[10px]">24h Volume({baseCurrency})</span>
        <span className="font-mono font-semibold text-dark-text">
          {(price.volume24h / price.price).toLocaleString('en-US', { maximumFractionDigits: 3 })}
        </span>
      </div>

      {/* 24h Volume (USDT) */}
      <div className="flex flex-col shrink-0">
        <span className="text-dark-textSecondary text-[10px]">24h Volume(USDT)</span>
        <span className="font-mono font-semibold text-dark-text">
          {price.volume24h.toLocaleString('en-US', { maximumFractionDigits: 0 })}
        </span>
      </div>

      {/* Open Interest (Futures only) */}
      {mode === 'futures' && (
        <div className="flex flex-col shrink-0">
          <span className="text-dark-textSecondary text-[10px] flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            Open Interest
          </span>
          <span className="font-mono font-semibold text-dark-text">
            {openInterest}
          </span>
        </div>
      )}
    </div>
  );
}

