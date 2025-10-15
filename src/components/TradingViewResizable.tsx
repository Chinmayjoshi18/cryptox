import { useState, useRef, useEffect } from 'react';
import PriceChartEnhanced from './PriceChartEnhanced';
import OrderBookEnhanced from './OrderBookEnhanced';
import TradePanel from './TradePanel';
import RecentTrades from './RecentTrades';
import OrdersPanel from './OrdersPanel';
import PositionsPanel from './PositionsPanel';
import MarketStats from './MarketStats';
import PortfolioStats from './PortfolioStats';
import PriceAlertsPanel from './PriceAlertsPanel';
import QuickTradePanel from './QuickTradePanel';
import PerformanceChart from './PerformanceChart';
import ResizeHandle from './ResizeHandle';
import { useLayoutStore } from '../store/useLayoutStore';

export default function TradingViewResizable() {
  const [activeTab, setActiveTab] = useState<'positions' | 'orders' | 'history' | 'portfolio'>('positions');
  
  const {
    orderBookWidth,
    bottomPanelHeight,
    tradePanelHeight,
    setOrderBookWidth,
    setBottomPanelHeight,
    setTradePanelHeight,
  } = useLayoutStore();

  const containerRef = useRef<HTMLDivElement>(null);

  const handleOrderBookResize = (delta: number) => {
    const container = containerRef.current;
    if (!container) return;
    
    const containerWidth = container.offsetWidth;
    const currentWidthPx = (orderBookWidth / 100) * containerWidth;
    const newWidthPx = Math.max(250, Math.min(500, currentWidthPx + delta));
    const newWidthPercent = (newWidthPx / containerWidth) * 100;
    
    setOrderBookWidth(Math.round(newWidthPercent));
  };

  const handleBottomPanelResize = (delta: number) => {
    const newHeight = Math.max(150, Math.min(400, bottomPanelHeight - delta));
    setBottomPanelHeight(newHeight);
  };

  const handleTradePanelResize = (delta: number) => {
    const newHeight = Math.max(250, Math.min(450, tradePanelHeight - delta));
    setTradePanelHeight(newHeight);
  };

  return (
    <div ref={containerRef} className="flex flex-col h-[calc(100vh-112px)]">
      {/* Main Trading Area */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Left Column - Chart + Order Panels */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Market Stats */}
          <MarketStats />
          
          {/* Chart */}
          <div className="flex-1 bg-dark-surface border-b border-dark-border min-h-0">
            <PriceChartEnhanced />
          </div>

          {/* Resize Handle */}
          <ResizeHandle direction="vertical" onResize={handleBottomPanelResize} />

          {/* Orders/Positions Tabs */}
          <div 
            style={{ height: `${bottomPanelHeight}px` }}
            className="bg-dark-surface border-t border-dark-border flex flex-col"
          >
            <div className="flex border-b border-dark-border">
              <button
                onClick={() => setActiveTab('positions')}
                className={`px-4 py-2 text-sm font-medium ${
                  activeTab === 'positions'
                    ? 'text-dark-text border-b-2 border-primary'
                    : 'text-dark-textSecondary'
                }`}
              >
                Positions
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`px-4 py-2 text-sm font-medium ${
                  activeTab === 'orders'
                    ? 'text-dark-text border-b-2 border-primary'
                    : 'text-dark-textSecondary'
                }`}
              >
                Open Orders
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`px-4 py-2 text-sm font-medium ${
                  activeTab === 'history'
                    ? 'text-dark-text border-b-2 border-primary'
                    : 'text-dark-textSecondary'
                }`}
              >
                Order History
              </button>
              <button
                onClick={() => setActiveTab('portfolio')}
                className={`px-4 py-2 text-sm font-medium ${
                  activeTab === 'portfolio'
                    ? 'text-dark-text border-b-2 border-primary'
                    : 'text-dark-textSecondary'
                }`}
              >
                Portfolio
              </button>
            </div>

            <div className="flex-1 overflow-auto min-h-0">
              {activeTab === 'positions' && <PositionsPanel />}
              {activeTab === 'orders' && <OrdersPanel showHistory={false} />}
              {activeTab === 'history' && <OrdersPanel showHistory={true} />}
              {activeTab === 'portfolio' && (
                <div className="p-4 space-y-4">
                  <PortfolioStats />
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <QuickTradePanel />
                    <PerformanceChart />
                  </div>
                  <PriceAlertsPanel />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Vertical Resize Handle */}
        <ResizeHandle direction="horizontal" onResize={handleOrderBookResize} />

        {/* Right Column - Order Book + Trades + Trade Panel */}
        <div 
          style={{ width: `${orderBookWidth}%` }}
          className="flex flex-col border-l border-dark-border bg-dark-surface"
        >
          {/* Order Book */}
          <div className="flex-1 border-b border-dark-border overflow-hidden min-h-0">
            <OrderBookEnhanced />
          </div>

          {/* Recent Trades */}
          <div className="h-48 border-b border-dark-border">
            <RecentTrades />
          </div>

          {/* Resize Handle */}
          <ResizeHandle direction="vertical" onResize={handleTradePanelResize} />

          {/* Trade Panel */}
          <div style={{ height: `${tradePanelHeight}px` }} className="overflow-hidden">
            <TradePanel />
          </div>
        </div>
      </div>
    </div>
  );
}

