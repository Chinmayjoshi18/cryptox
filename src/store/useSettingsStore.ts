import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  // Trading settings
  confirmOrders: boolean;
  soundEnabled: boolean;
  defaultOrderType: 'market' | 'limit' | 'stop-limit';
  
  // Display settings
  showVolume: boolean;
  chartType: 'candlestick' | 'line';
  
  // Actions
  setConfirmOrders: (value: boolean) => void;
  setSoundEnabled: (value: boolean) => void;
  setDefaultOrderType: (type: 'market' | 'limit' | 'stop-limit') => void;
  setShowVolume: (value: boolean) => void;
  setChartType: (type: 'candlestick' | 'line') => void;
  resetSettings: () => void;
}

const defaultSettings = {
  confirmOrders: true,
  soundEnabled: true,
  defaultOrderType: 'limit' as const,
  showVolume: true,
  chartType: 'candlestick' as const,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaultSettings,

      setConfirmOrders: (value) => set({ confirmOrders: value }),
      setSoundEnabled: (value) => set({ soundEnabled: value }),
      setDefaultOrderType: (type) => set({ defaultOrderType: type }),
      setShowVolume: (value) => set({ showVolume: value }),
      setChartType: (type) => set({ chartType: type }),
      resetSettings: () => set(defaultSettings),
    }),
    {
      name: 'cryptox-settings',
    }
  )
);

