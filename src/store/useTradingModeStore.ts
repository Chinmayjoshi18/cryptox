import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type TradingMode = 'spot' | 'futures';
export type MarginMode = 'cross' | 'isolated';

interface TradingModeState {
  mode: TradingMode;
  leverage: number;
  marginMode: MarginMode;
  setMode: (mode: TradingMode) => void;
  setLeverage: (leverage: number) => void;
  setMarginMode: (marginMode: MarginMode) => void;
}

export const useTradingModeStore = create<TradingModeState>()(
  persist(
    (set) => ({
      mode: 'spot',
      leverage: 1,
      marginMode: 'cross',
      setMode: (mode) => set({ mode }),
      setLeverage: (leverage) => set({ leverage }),
      setMarginMode: (marginMode) => set({ marginMode }),
    }),
    {
      name: 'trading-mode-storage',
    }
  )
);
