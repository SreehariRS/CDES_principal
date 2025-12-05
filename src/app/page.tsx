"use client";

import { useState } from "react";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { ActionsTable } from "@/components/dashboard/ActionsTable";
import { BrandVisibility } from "@/components/dashboard/BrandVisibility";
import { ChartSection } from "@/components/dashboard/ChartSection";
import { CustomerJourneyFunnel } from "@/components/dashboard/CustomerJourneyFunnel";
import { DashboardFooter } from "@/components/dashboard/DashboardFooter";
import { FeedbackSentiment } from "@/components/dashboard/FeedbackSentiment";
import { FeedbackTraffic } from "@/components/dashboard/FeedbackTraffic";
import { FollowupTable } from "@/components/dashboard/FollowupTable";
import { Header } from "@/components/dashboard/Header";
import { InsightsOverview } from "@/components/dashboard/InsightsOverview";
import { LoyaltyProgram } from "@/components/dashboard/LoyaltyProgram";
import { LuckyDraw } from "@/components/dashboard/LuckyDraw";
import { RatingsComparison } from "@/components/dashboard/RatingsComparison";
import { ReviewSharing } from "@/components/dashboard/ReviewSharing";
import { Section } from "@/components/dashboard/Section";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { SupervisorPerformance } from "@/components/dashboard/SupervisorPerformance";
import { TrendsSection } from "@/components/dashboard/TrendsSection";
import { type AnalyticsOverviewParams } from "@/services/analytics";

export default function Home() {
  const [analyticsParams, setAnalyticsParams] = useState<AnalyticsOverviewParams>({
    period: "today",
  });

  return (
    <AuthGuard>
      <div className="min-h-screen bg-[#F3E9FE] text-[#2D2A32]">
        <Header />
        <main className="flex flex-col gap-6 py-6">
          <InsightsOverview onFilterChange={setAnalyticsParams} />
          <StatsCards params={analyticsParams} />
          <ChartSection />
          <Section className="grid gap-6 lg:grid-cols-2">
            <RatingsComparison />
            <SupervisorPerformance />
          </Section>
          <FollowupTable />
          <ActionsTable />
          {/* <Section className="grid gap-6 lg:grid-cols-2">
            <ReviewSharing />
            <LoyaltyProgram />
          </Section> */}
          <Section className="grid gap-6 lg:grid-cols-2">
            <TrendsSection />
            <BrandVisibility />
          </Section>
          <LuckyDraw />
          <Section className="grid gap-6 lg:grid-cols-3">
            <CustomerJourneyFunnel />
            <FeedbackSentiment />
            <FeedbackTraffic />
          </Section>
        </main>
        <DashboardFooter />
      </div>
    </AuthGuard>
  );
}
