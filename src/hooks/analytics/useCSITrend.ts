"use client";

import { useQuery } from "@tanstack/react-query";

import { getCSITrend } from "@/services/analytics";

import { AnalyticsOverviewParams } from "@/services/analytics";

export const useCSITrend = (params?: AnalyticsOverviewParams) => {
  return useQuery({
    queryKey: ["csiTrend", params],
    queryFn: () => getCSITrend(params),
    refetchInterval: 60000, // Refetch every 60 seconds for real-time updates
    staleTime: 30000, // Consider data stale after 30 seconds
  });
};

