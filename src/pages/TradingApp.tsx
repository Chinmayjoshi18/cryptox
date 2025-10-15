import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import TickerBar from '../components/TickerBar';
import SymbolHeader from '../components/SymbolHeader';
import MarketStatsBar from '../components/MarketStatsBar';
import TradingViewBinance from '../components/TradingViewBinance';
import Toast from '../components/Toast';
import KeyboardShortcutsHelp from '../components/KeyboardShortcutsHelp';
import LiquidationWarning from '../components/LiquidationWarning';
import { useTradingStore } from '../store/useTradingStore';
import { useAuthStore } from '../store/useAuthStore';
import { usePriceAlertsStore } from '../store/usePriceAlertsStore';
import { useToastStore } from '../store/useToastStore';
import { marketDataService } from '../services/marketDataService';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { useLiquidationMonitor } from '../hooks/useLiquidationMonitor';

export default function TradingApp() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { selectedSymbol, updatePrice, updateOrderBook, addRecentTrade, prices } = useTradingStore();
  const { checkAlerts } = usePriceAlertsStore();
  const { addToast } = useToastStore();
  
  // Enable keyboard shortcuts
  useKeyboardShortcuts();
  
  // Enable liquidation monitoring for futures positions
  useLiquidationMonitor();

  // Redirect if not authenticated
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  // Monitor price alerts
  useEffect(() => {
    Object.entries(prices).forEach(([symbol, priceData]) => {
      const triggeredAlerts = checkAlerts(symbol, priceData.price);
      
      triggeredAlerts.forEach((alert) => {
        addToast({
          type: 'info',
          title: '🔔 Price Alert Triggered!',
          message: `${symbol}: ${alert.condition === 'above' ? 'Above' : 'Below'} ${alert.targetPrice.toFixed(2)}`,
          duration: 8000,
        });
      });
    });
  }, [prices, checkAlerts, addToast]);

  useEffect(() => {
    // Subscribe to market data for selected symbol
    const unsubPrice = marketDataService.subscribeToPriceUpdates(selectedSymbol, (data) => {
      updatePrice(selectedSymbol, data);
    });

    const unsubOrderBook = marketDataService.subscribeToOrderBook(selectedSymbol, (bids, asks) => {
      updateOrderBook(bids, asks);
    });

    const unsubTrades = marketDataService.subscribeToTrades(selectedSymbol, (trade) => {
      addRecentTrade(trade);
    });

    return () => {
      unsubPrice();
      unsubOrderBook();
      unsubTrades();
    };
  }, [selectedSymbol, updatePrice, updateOrderBook, addRecentTrade]);

  if (!user) {
    return null; // Or a loading spinner
  }

  return (
    <div className="h-screen flex flex-col bg-dark-bg text-dark-text">
      <Header />
      <TickerBar />
      <SymbolHeader />
      <MarketStatsBar />
      <TradingViewBinance />
      <Toast />
      <KeyboardShortcutsHelp />
      <LiquidationWarning />
    </div>
  );
}

