import { useQuery } from "@tanstack/react-query";
import { getDelightTrends, DelightTrendsParams } from "@/services/analytics/analyticsService";

export const useDelightTrends = (params: DelightTrendsParams) => {
  return useQuery({
    queryKey: ["analytics", "delight-trends", params.period],
    queryFn: () => getDelightTrends(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
