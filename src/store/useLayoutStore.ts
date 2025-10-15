import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type LayoutPreset = 'classic' | 'compact' | 'pro';

interface LayoutState {
  currentLayout: LayoutPreset;
  chartHeight: number;
  orderBookWidth: number;
  bottomPanelHeight: number;
  tradePanelHeight: number;
  
  setLayout: (layout: LayoutPreset) => void;
  setChartHeight: (height: number) => void;
  setOrderBookWidth: (width: number) => void;
  setBottomPanelHeight: (height: number) => void;
  setTradePanelHeight: (height: number) => void;
  resetLayout: () => void;
}

const LAYOUT_PRESETS = {
  classic: {
    chartHeight: 60,
    orderBookWidth: 25,
    bottomPanelHeight: 250,
    tradePanelHeight: 320,
  },
  compact: {
    chartHeight: 70,
    orderBookWidth: 20,
    bottomPanelHeight: 200,
    tradePanelHeight: 280,
  },
  pro: {
    chartHeight: 55,
    orderBookWidth: 30,
    bottomPanelHeight: 280,
    tradePanelHeight: 350,
  },
};

export const useLayoutStore = create<LayoutState>()(
  persist(
    (set) => ({
      currentLayout: 'classic',
      ...LAYOUT_PRESETS.classic,

      setLayout: (layout) => {
        set({
          currentLayout: layout,
          ...LAYOUT_PRESETS[layout],
        });
      },

      setChartHeight: (height) => set({ chartHeight: height }),
      setOrderBookWidth: (width) => set({ orderBookWidth: width }),
      setBottomPanelHeight: (height) => set({ bottomPanelHeight: height }),
      setTradePanelHeight: (height) => set({ tradePanelHeight: height }),

      resetLayout: () =>
        set((state) => ({
          ...LAYOUT_PRESETS[state.currentLayout],
        })),
    }),
    {
      name: 'cryptox-layout',
    }
  )
);

