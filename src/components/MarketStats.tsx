import { useTradingStore } from '../store/useTradingStore';

export default function MarketStats() {
  const { selectedSymbol, prices } = useTradingStore();
  const priceData = prices[selectedSymbol];

  if (!priceData) return null;

  const stats = [
    {
      label: '24h Change',
      value: `${priceData.change24h >= 0 ? '+' : ''}${priceData.change24h.toFixed(2)}%`,
      color: priceData.change24h >= 0 ? 'text-success' : 'text-danger',
    },
    {
      label: '24h High',
      value: priceData.high24h.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      color: 'text-dark-text',
    },
    {
      label: '24h Low',
      value: priceData.low24h.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      color: 'text-dark-text',
    },
    {
      label: '24h Volume',
      value: `${(priceData.volume24h / 1000000).toFixed(2)}M`,
      color: 'text-dark-text',
    },
  ];

  return (
    <div className="h-12 bg-dark-surface border-b border-dark-border flex items-center px-4 gap-6">
      <span className="font-medium">{selectedSymbol.replace('-', '/')}</span>
      {stats.map((stat, index) => (
        <div key={index} className="flex flex-col">
          <span className="text-xs text-dark-textSecondary">{stat.label}</span>
          <span className={`text-sm font-medium ${stat.color}`}>{stat.value}</span>
        </div>
      ))}
    </div>
  );
}


