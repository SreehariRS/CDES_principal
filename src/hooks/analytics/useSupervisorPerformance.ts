"use client";

import { useQuery } from "@tanstack/react-query";

import { getSupervisorPerformance, type AnalyticsOverviewParams } from "@/services/analytics";

export const useSupervisorPerformance = (params?: AnalyticsOverviewParams) => {
  return useQuery({
    queryKey: ["supervisorPerformance", params],
    queryFn: () => getSupervisorPerformance(params),
    refetchInterval: 60000, // Refetch every 60 seconds for real-time updates
    staleTime: 30000, // Consider data stale after 30 seconds
  });
};

