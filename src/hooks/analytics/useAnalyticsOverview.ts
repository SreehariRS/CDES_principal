"use client";

import { useQuery } from "@tanstack/react-query";

import { getAnalyticsOverview, type AnalyticsOverviewParams } from "@/services/analytics";

export const useAnalyticsOverview = (params?: AnalyticsOverviewParams) => {
  return useQuery({
    queryKey: ["analyticsOverview", params],
    queryFn: () => getAnalyticsOverview(params),
    refetchInterval: 60000, // Refetch every 60 seconds for real-time updates
    staleTime: 30000, // Consider data stale after 30 seconds
  });
};
