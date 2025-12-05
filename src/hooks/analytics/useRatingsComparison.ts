"use client";

import { useQuery } from "@tanstack/react-query";

import { getRatingsComparison, type AnalyticsOverviewParams } from "@/services/analytics";

export const useRatingsComparison = (params?: AnalyticsOverviewParams) => {
  return useQuery({
    queryKey: ["ratingsComparison", params],
    queryFn: () => getRatingsComparison(params),
    refetchInterval: 60000, // Refetch every 60 seconds for real-time updates
    staleTime: 30000, // Consider data stale after 30 seconds
  });
};

