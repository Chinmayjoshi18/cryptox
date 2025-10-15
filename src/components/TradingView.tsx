import { useState } from 'react';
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

export default function TradingView() {
  const [activeTab, setActiveTab] = useState<'positions' | 'orders' | 'history' | 'portfolio'>('positions');

  return (
    <div className="flex flex-col h-[calc(100vh-112px)]">
      {/* Main Trading Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Column - Chart + Order Panels */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Market Stats */}
          <MarketStats />
          
          {/* Chart */}
          <div className="flex-1 bg-dark-surface border-b border-dark-border">
            <PriceChartEnhanced />
          </div>

          {/* Orders/Positions Tabs */}
          <div className="h-64 bg-dark-surface border-t border-dark-border">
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

            <div className="h-[calc(100%-41px)] overflow-auto">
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

        {/* Right Column - Order Book + Trades + Trade Panel */}
        <div className="w-80 xl:w-96 flex flex-col border-l border-dark-border bg-dark-surface">
          {/* Order Book */}
          <div className="flex-1 border-b border-dark-border overflow-hidden">
            <OrderBookEnhanced />
          </div>

          {/* Recent Trades */}
          <div className="h-48 border-b border-dark-border">
            <RecentTrades />
          </div>

          {/* Trade Panel */}
          <div className="h-80">
            <TradePanel />
          </div>
        </div>
      </div>
    </div>
  );
}


