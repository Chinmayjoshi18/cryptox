import { useState, useEffect } from 'react';
import { useTradingStore } from '../store/useTradingStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { useTradingModeStore } from '../store/useTradingModeStore';
import { ArrowDownUp, Wallet, AlertCircle, TrendingUp } from 'lucide-react';
import TradeConfirmationModal from './TradeConfirmationModal';
import PositionRiskDisplay from './PositionRiskDisplay';

export default function TradePanel() {
  const {
    selectedSymbol,
    prices,
    balances,
    orderType,
    orderSide,
    setOrderType,
    setOrderSide,
    placeOrder,
  } = useTradingStore();

  const confirmOrders = useSettingsStore((state) => state.confirmOrders);
  const { mode, leverage, marginMode } = useTradingModeStore();

  const [price, setPrice] = useState('');
  const [amount, setAmount] = useState('');
  const [stopPrice, setStopPrice] = useState('');
  const [takeProfit, setTakeProfit] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [showTPSL, setShowTPSL] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [pendingOrder, setPendingOrder] = useState<any>(null);
  const [amountType, setAmountType] = useState<'base' | 'quote'>('base'); // BTC or USDT
  const [sliderValue, setSliderValue] = useState(0); // Separate state for slider percentage

  const currentPrice = prices[selectedSymbol]?.price || 0;
  const [baseCurrency, quoteCurrency] = selectedSymbol.split('-');

  const baseBalance = balances.find((b) => b.currency === baseCurrency);
  const quoteBalance = balances.find((b) => b.currency === quoteCurrency);

  // Calculate total with leverage consideration for futures and amount type
  let baseTotal = 0;
  let displayAmount = parseFloat(amount || '0');
  
  if (amountType === 'quote') {
    // User entered USDT, so amount is already in USDT
    baseTotal = displayAmount;
    displayAmount = displayAmount / (orderType === 'market' ? currentPrice : parseFloat(price) || currentPrice);
  } else {
    // User entered BTC
    baseTotal = price && amount ? parseFloat(price) * parseFloat(amount) : 
                orderType === 'market' && amount ? currentPrice * parseFloat(amount) : 0;
  }
  
  const total = mode === 'futures' ? baseTotal / leverage : baseTotal;
  const effectiveAmount = mode === 'futures' ? displayAmount * leverage : displayAmount;

  // Listen for price selection from order book
  useEffect(() => {
    const handlePriceSelected = (event: CustomEvent) => {
      const selectedPrice = event.detail.price;
      setPrice(selectedPrice.toFixed(2));
    };

    window.addEventListener('orderbook-price-selected', handlePriceSelected as EventListener);
    return () => {
      window.removeEventListener('orderbook-price-selected', handlePriceSelected as EventListener);
    };
  }, []);

  // Auto-fill current price for limit orders
  useEffect(() => {
    if (orderType === 'limit' && !price && currentPrice) {
      setPrice(currentPrice.toFixed(2));
    }
  }, [orderType, currentPrice]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!amount || parseFloat(amount) <= 0) {
      return;
    }

    let orderPrice = currentPrice;
    if (orderType === 'limit' || orderType === 'stop-limit') {
      if (!price || parseFloat(price) <= 0) {
        return;
      }
      orderPrice = parseFloat(price);
    }

    if (orderType === 'stop-limit' && (!stopPrice || parseFloat(stopPrice) <= 0)) {
      return;
    }

    // Convert USDT amount to BTC if needed
    let orderAmount = parseFloat(amount);
    if (amountType === 'quote') {
      // User entered USDT, convert to BTC
      orderAmount = orderAmount / orderPrice;
    }

    const orderData = {
      symbol: selectedSymbol,
      type: orderType,
      side: orderSide,
      price: orderPrice,
      amount: orderAmount,
      stopPrice: stopPrice ? parseFloat(stopPrice) : undefined,
      takeProfit: takeProfit ? parseFloat(takeProfit) : undefined,
      stopLoss: stopLoss ? parseFloat(stopLoss) : undefined,
    };

    // Show confirmation modal if enabled in settings
    if (confirmOrders) {
      setPendingOrder(orderData);
      setShowConfirmation(true);
    } else {
      executeOrder(orderData);
    }
  };

  const executeOrder = (orderData: any) => {
    placeOrder(orderData);

    // Reset form
    setAmount('');
    setSliderValue(0); // Reset slider
    if (orderType === 'market') {
      setPrice('');
    }
    setStopPrice('');
    setTakeProfit('');
    setStopLoss('');
    setShowConfirmation(false);
    setPendingOrder(null);
  };

  const handleConfirmOrder = () => {
    if (pendingOrder) {
      executeOrder(pendingOrder);
    }
  };

  const handleCancelConfirmation = () => {
    setShowConfirmation(false);
    setPendingOrder(null);
  };

  const setPercentage = (percentage: number) => {
    setSliderValue(percentage * 100); // Update slider state
    
    const usePrice = orderType === 'market' ? currentPrice : parseFloat(price) || currentPrice;
    if (!usePrice || usePrice <= 0) return;

    if (mode === 'futures') {
      // Futures mode: always use USDT balance (margin)
      const availableUSDT = quoteBalance?.available || 0;
      const maxPositionValue = availableUSDT * leverage;
      const maxBTC = maxPositionValue / usePrice;

      if (amountType === 'quote') {
        // User wants to enter USDT amount
        setAmount((availableUSDT * percentage).toFixed(2));
      } else {
        // User wants to enter BTC amount
        setAmount((maxBTC * percentage).toFixed(8));
      }
    } else {
      // Spot mode
      if (orderSide === 'buy') {
        const availableUSDT = quoteBalance?.available || 0;
        if (amountType === 'quote') {
          setAmount((availableUSDT * percentage).toFixed(2));
        } else {
          const maxBTC = availableUSDT / usePrice;
          setAmount((maxBTC * percentage).toFixed(8));
        }
      } else {
        // Spot sell
        const availableBTC = baseBalance?.available || 0;
        if (amountType === 'quote') {
          setAmount((availableBTC * percentage * usePrice).toFixed(2));
        } else {
          setAmount((availableBTC * percentage).toFixed(8));
        }
      }
    }
  };

  // Calculate warnings
  const priceWarning = () => {
    if (orderType === 'limit' && price && currentPrice) {
      const priceNum = parseFloat(price);
      const diff = Math.abs((priceNum - currentPrice) / currentPrice) * 100;
      
      if (orderSide === 'buy' && priceNum > currentPrice * 1.05) {
        return `Price is ${diff.toFixed(1)}% above market`;
      }
      if (orderSide === 'sell' && priceNum < currentPrice * 0.95) {
        return `Price is ${diff.toFixed(1)}% below market`;
      }
    }
    return null;
  };

  const warning = priceWarning();

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="h-10 border-b border-dark-border flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
          <ArrowDownUp className="w-4 h-4 text-dark-textSecondary" />
          <span className="text-sm font-medium">Trade</span>
        </div>
        <div className="flex items-center gap-2">
          {mode === 'futures' && (
            <>
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                marginMode === 'cross'
                  ? 'bg-warning/15 text-warning border border-warning/30'
                  : 'bg-primary/15 text-primary border border-primary/30'
              }`}>
                {marginMode === 'cross' ? 'Cross' : 'Isolated'} {leverage}x
              </span>
              <TrendingUp className="w-3.5 h-3.5 text-warning" />
            </>
          )}
          {mode === 'spot' && (
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary/10 text-primary">
              Spot
            </span>
          )}
        </div>
      </div>

      {/* Order Type Tabs */}
      <div className="flex border-b border-dark-border">
        <button
          onClick={() => setOrderType('limit')}
          className={`flex-1 py-2 text-xs font-medium transition-colors ${
            orderType === 'limit'
              ? 'text-dark-text border-b-2 border-primary'
              : 'text-dark-textSecondary hover:text-dark-text'
          }`}
        >
          Limit
        </button>
        <button
          onClick={() => setOrderType('market')}
          className={`flex-1 py-2 text-xs font-medium transition-colors ${
            orderType === 'market'
              ? 'text-dark-text border-b-2 border-primary'
              : 'text-dark-textSecondary hover:text-dark-text'
          }`}
        >
          Market
        </button>
        <button
          onClick={() => setOrderType('stop-limit')}
          className={`flex-1 py-2 text-xs font-medium transition-colors ${
            orderType === 'stop-limit'
              ? 'text-dark-text border-b-2 border-primary'
              : 'text-dark-textSecondary hover:text-dark-text'
          }`}
        >
          Stop-Limit
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-3 space-y-3">
        {/* Balance Display */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 text-dark-textSecondary">
            <Wallet className="w-3 h-3" />
            <span>Available</span>
          </div>
          <div className="font-mono font-semibold">
            <span>
              {quoteBalance?.available.toFixed(2)} {quoteCurrency}
            </span>
          </div>
        </div>

        {/* Current Market Price */}
        {orderType === 'market' && (
          <div className="bg-dark-surface2 rounded p-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-dark-textSecondary">Market Price</span>
              <span className="font-mono font-medium">{currentPrice.toFixed(2)} {quoteCurrency}</span>
            </div>
          </div>
        )}

        {/* Stop Price (for stop-limit) */}
        {orderType === 'stop-limit' && (
          <div>
            <label className="text-xs text-dark-textSecondary mb-1 block">
              Stop Price
            </label>
            <input
              type="number"
              value={stopPrice}
              onChange={(e) => setStopPrice(e.target.value)}
              placeholder={currentPrice.toFixed(2)}
              className="w-full bg-dark-surface2 border border-dark-border rounded px-3 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
              step="0.01"
            />
            <p className="text-xs text-dark-textSecondary mt-1">
              Order will trigger when price reaches this level
            </p>
          </div>
        )}

        {/* Price */}
        {orderType !== 'market' && (
          <div>
            <label className="text-xs text-dark-textSecondary mb-1 block">
              Price
            </label>
            <div className="relative">
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder={currentPrice.toFixed(2)}
                className="w-full bg-dark-surface2 border border-dark-border rounded px-3 py-2 pr-16 text-sm focus:outline-none focus:border-primary transition-colors"
                step="0.01"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-dark-textSecondary">
                {quoteCurrency}
              </span>
            </div>
            {warning && (
              <div className="flex items-center gap-1 mt-1 text-xs text-yellow-500">
                <AlertCircle className="w-3 h-3" />
                <span>{warning}</span>
              </div>
            )}
          </div>
        )}

        {/* Amount */}
        <div>
          <label className="text-xs text-dark-textSecondary mb-1 flex items-center justify-between">
            <span>Amount</span>
            <button
              type="button"
              onClick={() => setAmountType(amountType === 'base' ? 'quote' : 'base')}
              className="text-xs text-primary hover:text-primary/80 transition-colors"
            >
              Switch to {amountType === 'base' ? quoteCurrency : baseCurrency}
            </button>
          </label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => {
                const value = e.target.value;
                setAmount(value);
                // Update slider when amount is manually entered
                const numValue = parseFloat(value) || 0;
                const usePrice = orderType === 'market' ? currentPrice : parseFloat(price) || currentPrice;
                
                if (usePrice > 0) {
                  let maxValue = 0;
                  if (mode === 'futures') {
                    const availableUSDT = quoteBalance?.available || 0;
                    maxValue = amountType === 'quote' ? availableUSDT : (availableUSDT * leverage) / usePrice;
                  } else if (orderSide === 'buy') {
                    const availableUSDT = quoteBalance?.available || 0;
                    maxValue = amountType === 'quote' ? availableUSDT : availableUSDT / usePrice;
                  } else {
                    const availableBTC = baseBalance?.available || 0;
                    maxValue = amountType === 'quote' ? availableBTC * usePrice : availableBTC;
                  }
                  
                  if (maxValue > 0) {
                    setSliderValue(Math.min(100, Math.max(0, (numValue / maxValue) * 100)));
                  }
                }
              }}
              placeholder="0.00"
              className="w-full bg-dark-surface2 border border-dark-border rounded px-3 py-2 pr-16 text-sm focus:outline-none focus:border-primary transition-colors"
              step={amountType === 'base' ? '0.00000001' : '0.01'}
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-dark-textSecondary">
              {amountType === 'base' ? baseCurrency : quoteCurrency}
            </span>
          </div>
        </div>

        {/* Amount Slider */}
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={sliderValue}
            onChange={(e) => {
              const newValue = parseFloat(e.target.value);
              setPercentage(newValue / 100);
            }}
            className="w-full h-1 bg-dark-border rounded-lg appearance-none cursor-pointer slider-thumb"
            style={{
              background: `linear-gradient(to right, rgb(59, 130, 246) 0%, rgb(59, 130, 246) ${sliderValue}%, rgb(75, 85, 99) ${sliderValue}%, rgb(75, 85, 99) 100%)`
            }}
          />
          {/* Slider markers */}
          <div className="flex justify-between px-0.5">
            {[0, 25, 50, 75, 100].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setPercentage(pct / 100)}
                className="w-1 h-1 rounded-full bg-dark-border hover:bg-dark-text transition-colors"
                title={`${pct}%`}
              />
            ))}
          </div>
        </div>

        {/* TP/SL Section */}
        {mode === 'futures' && (
          <div className="border border-dark-border rounded-lg">
            <button
              type="button"
              onClick={() => setShowTPSL(!showTPSL)}
              className="w-full flex items-center justify-between px-3 py-2 hover:bg-dark-surface2 transition-colors rounded-t-lg"
            >
              <span className="text-xs font-medium text-dark-text">TP/SL</span>
              <span className="text-xs text-dark-textSecondary">
                {showTPSL ? '▼' : '▶'} {takeProfit || stopLoss ? '●' : ''}
              </span>
            </button>
            
            {showTPSL && (
              <div className="px-3 pb-3 space-y-2 border-t border-dark-border pt-2">
                {/* Take Profit */}
                <div>
                  <label className="text-xs text-dark-textSecondary mb-1 block">
                    Take Profit
                  </label>
                  <input
                    type="number"
                    value={takeProfit}
                    onChange={(e) => setTakeProfit(e.target.value)}
                    placeholder={currentPrice ? (currentPrice * 1.05).toFixed(2) : '0.00'}
                    className="w-full bg-dark-surface2 border border-dark-border rounded px-3 py-1.5 text-xs focus:outline-none focus:border-success transition-colors"
                    step="0.01"
                  />
                </div>

                {/* Stop Loss */}
                <div>
                  <label className="text-xs text-dark-textSecondary mb-1 block">
                    Stop Loss
                  </label>
                  <input
                    type="number"
                    value={stopLoss}
                    onChange={(e) => setStopLoss(e.target.value)}
                    placeholder={currentPrice ? (currentPrice * 0.95).toFixed(2) : '0.00'}
                    className="w-full bg-dark-surface2 border border-dark-border rounded px-3 py-1.5 text-xs focus:outline-none focus:border-danger transition-colors"
                    step="0.01"
                  />
                </div>

                <p className="text-[10px] text-dark-textSecondary">
                  Set automatic profit-taking and loss-limiting orders
                </p>
              </div>
            )}
          </div>
        )}

        {/* Total */}
        <div className="bg-dark-surface2 rounded p-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-dark-textSecondary">
              {mode === 'futures' ? 'Margin Required' : 'Total'}
            </span>
            <span className="font-mono font-medium">
              {total.toFixed(2)} {quoteCurrency}
            </span>
          </div>
          {mode === 'futures' && amount && (
            <>
              <div className="flex items-center justify-between text-xs mt-1.5 pt-1.5 border-t border-dark-border">
                <span className="text-dark-textSecondary">Position Size</span>
                <span className="font-mono font-medium text-warning">
                  {effectiveAmount.toFixed(8)} {baseCurrency}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs mt-1">
                <span className="text-dark-textSecondary">Leverage</span>
                <span className="font-mono font-medium text-warning">{leverage}x</span>
              </div>
            </>
          )}
        </div>

        {/* Buy/Sell Buttons (Long/Short for Futures) */}
        <div className="flex gap-2 pt-2">
          <button
            type="submit"
            onClick={() => setOrderSide('buy')}
            disabled={!amount || (orderType !== 'market' && !price)}
            className={`flex-1 py-3 rounded font-semibold text-sm transition-all ${
              mode === 'futures'
                ? orderSide === 'buy'
                  ? 'bg-success hover:bg-success-hover text-white shadow-lg ring-2 ring-success/50'
                  : 'bg-success/80 hover:bg-success text-white'
                : orderSide === 'buy'
                ? 'bg-success hover:bg-success-hover text-white shadow-lg'
                : 'bg-dark-surface2 text-dark-textSecondary hover:bg-dark-border'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {mode === 'futures' ? `Open Long` : `Buy ${baseCurrency}`}
          </button>
          <button
            type="submit"
            onClick={() => setOrderSide('sell')}
            disabled={!amount || (orderType !== 'market' && !price)}
            className={`flex-1 py-3 rounded font-semibold text-sm transition-all ${
              mode === 'futures'
                ? orderSide === 'sell'
                  ? 'bg-danger hover:bg-danger-hover text-white shadow-lg ring-2 ring-danger/50'
                  : 'bg-danger/80 hover:bg-danger text-white'
                : orderSide === 'sell'
                ? 'bg-danger hover:bg-danger-hover text-white shadow-lg'
                : 'bg-dark-surface2 text-dark-textSecondary hover:bg-dark-border'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {mode === 'futures' ? `Open Short` : `Sell ${baseCurrency}`}
          </button>
        </div>

        {/* Info Text */}
        <div className="pt-2 space-y-1">
          {mode === 'spot' && (
            <p className="text-xs text-primary text-center font-medium">
              Spot Trading: Direct buy/sell of assets
            </p>
          )}
          {mode === 'futures' && (
            <p className="text-xs text-warning text-center flex items-center justify-center gap-1 font-medium">
              <TrendingUp className="w-3 h-3" />
              Futures mode: {leverage}x leverage active
            </p>
          )}
          <p className="text-xs text-dark-textSecondary text-center">
            This is paper trading. No real funds are at risk.
          </p>
          {orderType === 'limit' && (
            <p className="text-xs text-dark-textSecondary text-center">
              💡 Tip: Click on order book prices to auto-fill
            </p>
          )}
        </div>
      </form>

      {/* Position Risk Display */}
      <PositionRiskDisplay />

      {/* Confirmation Modal */}
      {showConfirmation && pendingOrder && (
        <TradeConfirmationModal
          isOpen={showConfirmation}
          onClose={handleCancelConfirmation}
          onConfirm={handleConfirmOrder}
          orderDetails={{
            ...pendingOrder,
            total: pendingOrder.price * pendingOrder.amount,
          }}
        />
      )}
    </div>
  );
}
