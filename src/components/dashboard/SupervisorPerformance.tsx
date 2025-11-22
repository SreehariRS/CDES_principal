"use client";

import { useState } from "react";

import { SimpleDropdown } from "@/components/ui/SimpleDropdown";
import { getUniqueKey } from "@/utils/reactKeys";

const supervisors = [
  {
    name: "Suresh Kumar",
    role: "Supervisor",
    rating: "9.1",
    variant: "featured",
    badge: "🏅",
  },
  { name: "Rajesh Nair", role: "Supervisor", rating: "8.8", variant: "green", rank: 2 },
  { name: "Rajiv Menon", role: "Supervisor", rating: "8.5", variant: "green", rank: 3 },
  { name: "Mujeeb Ahmed", role: "Supervisor", rating: "7.9", variant: "yellow", rank: 4 },
  { name: "Deepu K", role: "Supervisor", rating: "6.8", variant: "red", rank: 5 },
];

const supervisorInsights = [
  {
    color: "#3CB371",
    text: "Suresh Kumar (9.1) - Benchmark Performance: Consistently excels in Supervisor Courtesy and Complaint Resolution. Model for team training.",
  },
  {
    color: "#3CB371",
    text: "Rajesh Nair (8.8) - High Performance: Strong in Clean & Finish standards. Minor improvement needed in Bill Explanation clarity.",
  },
  {
    color: "#3CB371",
    text: "Rajiv Menon (8.5) - High Performance with Minor Gaps: Excellent customer handling. Focus on reducing wait times during peak hours.",
  },
  {
    color: "#EFB700",
    text: "Mujeeb Ahmed (7.9) - Satisfactory: Needs coaching on product knowledge and billing transparency.",
  },
  {
    color: "#E63946",
    text: "Deepu K (6.8) - Below Average: Critical gaps in Supervisor Courtesy and Complaint Resolution. Immediate action required.",
  },
];

export function SupervisorPerformance() {
  const [selectedDateRange, setSelectedDateRange] = useState("today");
  return (
    <div className="flex h-full max-h-[700px] flex-col rounded-2xl border border-[#9D4EDD1a] bg-white p-5 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)]">
      <div className="flex items-center justify-between gap-4 pb-3">
        <h3 className="font-heading text-lg font-bold text-[#2D2A32]">
          Supervisor Performance Index
        </h3>
        <SimpleDropdown
          options={[
            { label: "Today", value: "today" },
            { label: "Yesterday", value: "yesterday" },
            { label: "This Week", value: "week" },
            { label: "This Month", value: "month" },
          ]}
          value={selectedDateRange}
          onChange={setSelectedDateRange}
        />
      </div>
      <div className="space-y-3 overflow-y-auto scrollbar-hide">
        <div className="space-y-2.5">
          {supervisors.map((supervisor, index) => (
            <SupervisorCard key={getUniqueKey(supervisor.name, index)} {...supervisor} />
          ))}
        </div>
        <div className="rounded-2xl border border-[#9D4EDD33] bg-gradient-to-br from-[#F3E9FE] to-[#FAF5FF] p-3.5">
          <h4 className="font-body text-sm font-semibold text-[#5A189A]">
            Audit Insights - Based on Supervisor Ratings
          </h4>
          <div className="mt-3 max-h-40 space-y-2.5 overflow-y-auto scrollbar-hide">
            {supervisorInsights.map((insight, index) => (
              <p key={getUniqueKey(insight.text, index)} className="flex items-start gap-2.5 text-sm text-[#2D2A32]">
                <span
                  className="mt-1 h-3 w-3 flex-shrink-0 rounded"
                  style={{ backgroundColor: insight.color }}
                />
                {insight.text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

type SupervisorProps = (typeof supervisors)[number];

function SupervisorCard({
  name,
  role,
  rating,
  variant,
  badge,
  rank,
}: SupervisorProps) {
  const variants = {
    featured:
      "bg-gradient-to-br from-[#5A189A] via-[#7B2CBF] to-[#9D4EDD] text-white shadow-[0px_4px_12px_rgba(90,24,154,0.3)]",
    green: "bg-[#E8F9EE] border border-[#3CB37133] text-[#2D2A32]",
    yellow: "bg-[#FFF7E6] border border-[#EFB70033] text-[#2D2A32]",
    red: "bg-[#FFE5E8] border border-[#E6394633] text-[#2D2A32]",
  } as const;

  return (
    <div
      className={`flex items-center gap-3.5 rounded-xl px-4 py-3 ${
        variants[variant as keyof typeof variants]
      }`}
    >
      {variant === "featured" ? (
        <span className="text-2xl" aria-hidden="true">
          {badge}
        </span>
      ) : (
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white ${
            variant === "green"
              ? "bg-[#3CB371]"
              : variant === "yellow"
                ? "bg-[#EFB700]"
                : "bg-[#E63946]"
          }`}
        >
          {rank}
        </span>
      )}
      <div className="flex flex-1 flex-col">
        <span className={`font-body text-base font-semibold ${variant === "featured" ? "text-white" : "text-[#2D2A32]"}`}>
          {name}
        </span>
        <span
          className={`text-sm ${
            variant === "featured" ? "text-white/80" : "text-[#6C6A73]"
          }`}
        >
          {role}
        </span>
      </div>
      <span
        className={`font-heading text-2xl font-bold ${
          variant === "featured"
            ? "text-white"
            : variant === "yellow"
              ? "text-[#EFB700]"
              : variant === "red"
                ? "text-[#E63946]"
                : "text-[#2D2A32]"
        }`}
      >
        {rating}
      </span>
    </div>
  );
}