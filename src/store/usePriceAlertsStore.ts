import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface PriceAlert {
  id: string;
  symbol: string;
  targetPrice: number;
  condition: 'above' | 'below';
  createdAt: number;
  triggered: boolean;
}

interface PriceAlertsState {
  alerts: PriceAlert[];
  addAlert: (alert: Omit<PriceAlert, 'id' | 'createdAt' | 'triggered'>) => void;
  removeAlert: (id: string) => void;
  triggerAlert: (id: string) => void;
  checkAlerts: (symbol: string, currentPrice: number) => PriceAlert[];
}

export const usePriceAlertsStore = create<PriceAlertsState>()(
  persist(
    (set, get) => ({
      alerts: [],

      addAlert: (alertData) => {
        const alert: PriceAlert = {
          ...alertData,
          id: `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          createdAt: Date.now(),
          triggered: false,
        };

        set((state) => ({
          alerts: [...state.alerts, alert],
        }));
      },

      removeAlert: (id) =>
        set((state) => ({
          alerts: state.alerts.filter((alert) => alert.id !== id),
        })),

      triggerAlert: (id) =>
        set((state) => ({
          alerts: state.alerts.map((alert) =>
            alert.id === id ? { ...alert, triggered: true } : alert
          ),
        })),

      checkAlerts: (symbol, currentPrice) => {
        const state = get();
        const triggeredAlerts: PriceAlert[] = [];

        state.alerts.forEach((alert) => {
          if (alert.symbol === symbol && !alert.triggered) {
            const shouldTrigger =
              (alert.condition === 'above' && currentPrice >= alert.targetPrice) ||
              (alert.condition === 'below' && currentPrice <= alert.targetPrice);

            if (shouldTrigger) {
              triggeredAlerts.push(alert);
              get().triggerAlert(alert.id);
            }
          }
        });

        return triggeredAlerts;
      },
    }),
    {
      name: 'cryptox-price-alerts',
    }
  )
);

