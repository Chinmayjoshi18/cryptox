import PriceChartEnhanced from './PriceChartEnhanced';
import OrderBookEnhanced from './OrderBookEnhanced';
import TradesPanel from './TradesPanel';
import TradePanel from './TradePanel';
import BottomTabs from './BottomTabs';

export default function TradingViewBinance() {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Side - Chart & Bottom Tabs */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Chart */}
          <div className="flex-1 overflow-hidden">
            <PriceChartEnhanced />
          </div>

          {/* Bottom Tabs */}
          <div className="h-64 border-t border-dark-border bg-dark-bg">
            <BottomTabs />
          </div>
        </div>

        {/* Right Side - Order Book & Trades */}
        <div className="w-[360px] flex flex-col border-l border-dark-border bg-dark-surface">
          {/* Order Book */}
          <div className="flex-1 border-b border-dark-border overflow-hidden">
            <OrderBookEnhanced />
          </div>

          {/* Trades */}
          <div className="h-72">
            <TradesPanel />
          </div>
        </div>

        {/* Trade Panel */}
        <div className="w-[340px] border-l border-dark-border overflow-y-auto scrollbar-thin bg-dark-surface">
          <TradePanel />
        </div>
      </div>
    </div>
  );
}

