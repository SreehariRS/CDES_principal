import { apiClient } from "../apiClient";

export interface AnalyticsCard {
  title: string;
  value: string | number;
  subtitle?: string;
  change?: string;
  changeDescription?: string;
  icon: string;
  performanceBand?: string;
}

export interface AnalyticsOverviewResponse {
  csi: AnalyticsCard;
  feedbackReceived: AnalyticsCard;
  supervisorsWithLowRating: AnalyticsCard;
  returningCustomers: AnalyticsCard;
  queuedAutoSend: AnalyticsCard;
}

export interface AnalyticsOverviewParams {
  period: "today" | "yesterday" | "this_week" | "this_month" | "custom";
  from?: string; // YYYY-MM-DD format (required when period is "custom")
  to?: string;   // YYYY-MM-DD format (required when period is "custom")
}

export const getAnalyticsOverview = async (
  params?: AnalyticsOverviewParams
): Promise<AnalyticsOverviewResponse> => {
  // Build query string
  const queryParams = new URLSearchParams();
  
  if (params?.period) {
    queryParams.append("period", params.period);
    
    if (params.period === "custom" && params.from && params.to) {
      queryParams.append("from", params.from);
      queryParams.append("to", params.to);
    }
  }
  
  const queryString = queryParams.toString();
  const url = queryString ? `/analytics/overview?${queryString}` : "/analytics/overview";
  
  const response = await apiClient.get<AnalyticsOverviewResponse>(url);

  return response.data;
};

export interface CSIDataPoint {
  date: string; // ISO date string (YYYY-MM-DD)
  score: number; // CSI score value
}

export interface CSITrendResponse {
  score: number;
  performanceBand: string;
  performanceBandLabel: string;
  trend: CSIDataPoint[];
  totalFeedback: number;
}

/**
 * Fetch CSI trend data for the last 7 days
 * GET /api/v1/analytics/csi
 */
export const getCSITrend = async (
  params?: AnalyticsOverviewParams
): Promise<CSITrendResponse> => {
  // Build query string
  const queryParams = new URLSearchParams();
  
  if (params?.period) {
    queryParams.append("period", params.period);
    
    if (params.period === "custom" && params.from && params.to) {
      queryParams.append("from", params.from);
      queryParams.append("to", params.to);
    }
  }
  
  const queryString = queryParams.toString();
  const url = queryString ? `/analytics/csi?${queryString}` : "/analytics/csi";
  
  const response = await apiClient.get<CSITrendResponse>(url);

  return response.data;
};

export interface RatingItem {
  questionKey: string;
  label: string;
  avgRating: number;
  performanceBand: string;
}

export interface AuditInsights {
  highestPerformingArea: string;
  priorityRiskCategory: string;
  experienceBalanceIndicator: string;
  customerDelightStrength: string;
  overallExperienceIndex: string;
  additionalInsights?: string;
}

export interface RatingsComparisonResponse {
  ratings: RatingItem[];
  auditInsights: AuditInsights;
}

/**
 * Fetch ratings comparison data
 * GET /api/v1/analytics/ratings-comparison
 */
export const getRatingsComparison = async (
  params?: AnalyticsOverviewParams
): Promise<RatingsComparisonResponse> => {
  // Build query string
  const queryParams = new URLSearchParams();
  
  if (params?.period) {
    queryParams.append("period", params.period);
    
    if (params.period === "custom" && params.from && params.to) {
      queryParams.append("from", params.from);
      queryParams.append("to", params.to);
    }
  }
  
  const queryString = queryParams.toString();
  const url = queryString ? `/analytics/ratings-comparison?${queryString}` : "/analytics/ratings-comparison";
  
  const response = await apiClient.get<RatingsComparisonResponse>(url);

  return response.data;
};

export interface Supervisor {
  supervisorId: string;
  name: string;
  role: string;
  avgRating: number;
  feedbackCount: number;
  rank: number;
  performanceBand: string;
  auditInsight: string;
}

export interface SupervisorPerformanceResponse {
  supervisors: Supervisor[];
}

/**
 * Fetch supervisor performance data
 * GET /api/v1/analytics/supervisor-performance
 */
export const getSupervisorPerformance = async (
  params?: AnalyticsOverviewParams
): Promise<SupervisorPerformanceResponse> => {
  // Build query string
  const queryParams = new URLSearchParams();
  
  if (params?.period) {
    queryParams.append("period", params.period);
    
    if (params.period === "custom" && params.from && params.to) {
      queryParams.append("from", params.from);
      queryParams.append("to", params.to);
    }
  }
  
  const queryString = queryParams.toString();
  const url = queryString ? `/analytics/supervisor-performance?${queryString}` : "/analytics/supervisor-performance";
  
  const response = await apiClient.get<SupervisorPerformanceResponse>(url);

  return response.data;
};

export interface FeedbackCountDataPoint {
  date: string; // YYYY-MM-DD
  count: number;
}

export interface AverageRatingDataPoint {
  date: string; // YYYY-MM-DD
  avgRating: number;
}

export interface DelightTrendsResponse {
  feedbackCountTrend: FeedbackCountDataPoint[];
  averageRatingTrend: AverageRatingDataPoint[];
  totalFeedback: number;
  overallAvgRating: number;
  suggestedCountYAxisMax: number;
  suggestedRatingYAxisMax: number;
  period: "this_week" | "this_month";
  startDate: string;
  endDate: string;
}

export interface DelightTrendsParams {
  period: "this_week" | "this_month";
}

/**
 * Fetch customer delight trends data
 * GET /api/v1/analytics/delight-trends
 */
export const getDelightTrends = async (
  params: DelightTrendsParams
): Promise<DelightTrendsResponse> => {
  const queryParams = new URLSearchParams();
  queryParams.append("period", params.period);
  
  const response = await apiClient.get<DelightTrendsResponse>(
    `/analytics/delight-trends?${queryParams.toString()}`
  );

  return response.data;
};
