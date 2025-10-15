import { useState } from 'react';
import EnhancedPositionsPanel from './EnhancedPositionsPanel';
import OrdersPanel from './OrdersPanel';
import { useTradingStore } from '../store/useTradingStore';

type TabType = 'positions' | 'orders' | 'history' | 'trade-history' | 'transactions';

export default function BottomTabs() {
  const [activeTab, setActiveTab] = useState<TabType>('positions');
  const { positions, orders } = useTradingStore();

  const openPositions = positions.length;
  const openOrders = orders.filter(o => o.status === 'pending').length;

  const tabs = [
    { id: 'positions' as TabType, label: 'Positions', count: openPositions },
    { id: 'orders' as TabType, label: 'Open Orders', count: openOrders },
    { id: 'history' as TabType, label: 'Order History', count: undefined },
    { id: 'trade-history' as TabType, label: 'Trade History', count: undefined },
    { id: 'transactions' as TabType, label: 'Transaction History', count: undefined },
  ];

  return (
    <div className="flex flex-col h-full bg-dark-bg">
      {/* Tabs Header */}
      <div className="h-10 border-b border-dark-border flex items-center px-3 gap-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative px-1 py-2 text-[13px] font-medium transition-colors ${
              activeTab === tab.id
                ? 'text-warning'
                : 'text-dark-textSecondary hover:text-dark-text'
            }`}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && tab.count > 0 && (
              <span className={`ml-1.5 ${activeTab === tab.id ? 'text-warning' : 'text-dark-textSecondary'}`}>
                ({tab.count})
              </span>
            )}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-warning rounded-t" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden bg-dark-bg">
        {activeTab === 'positions' && <EnhancedPositionsPanel />}
        {activeTab === 'orders' && <OrdersPanel />}
        {activeTab === 'history' && (
          <div className="flex items-center justify-center h-full text-dark-textSecondary text-sm">
            <div className="text-center">
              <div className="text-4xl mb-2">📋</div>
              <div>No Order History</div>
            </div>
          </div>
        )}
        {activeTab === 'trade-history' && (
          <div className="flex items-center justify-center h-full text-dark-textSecondary text-sm">
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <div>No Trade History</div>
            </div>
          </div>
        )}
        {activeTab === 'transactions' && (
          <div className="flex items-center justify-center h-full text-dark-textSecondary text-sm">
            <div className="text-center">
              <div className="text-4xl mb-2">💳</div>
              <div>No Transaction History</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

