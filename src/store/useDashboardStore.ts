import { create } from 'zustand';
import { AnalyticsOverviewParams } from '@/services/analytics';

interface DashboardState {
  globalFilter: AnalyticsOverviewParams;
  setGlobalFilter: (filter: AnalyticsOverviewParams) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  globalFilter: { period: 'today' },
  setGlobalFilter: (filter) => set({ globalFilter: filter }),
}));
