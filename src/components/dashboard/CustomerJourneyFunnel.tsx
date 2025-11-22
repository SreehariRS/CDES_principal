"use client";

import { getUniqueKey } from "@/utils/reactKeys";

const funnelSteps = [
  { label: "Survey Created", value: 1247, color: "#4285F4" }, 
  { label: "Feedback Requested", value: 1230, color: "#3CB371" },
  { label: "Feedback Given", value: 1000, color: "#EFB700" }, 
  { label: "9 & Above Delight Rating", value: 800, color: "#9D4EDD" }, 
  { label: "Reviews Shared", value: 200, color: "#F472B6" },
];

export function CustomerJourneyFunnel() {
  const maxValue = funnelSteps[0].value;

  return (
    <div className="rounded-2xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.08)]">
      <h3 className="font-heading text-xl font-bold text-[#2D2A32]">
        Customer Journey Funnel
      </h3>

      <div className="mt-4 flex flex-col gap-3">
        {funnelSteps.map((step, index) => {
          const widthPercent = (step.value / maxValue) * 100;
          return (
            <div
              key={getUniqueKey(step.label, index)}
              className="rounded-xl px-4 py-3 text-white font-semibold shadow-sm"
              style={{
                backgroundColor: step.color,
                width: `${widthPercent}%`,
                minWidth: "60%",
              }}
            >
              <div className="flex items-center justify-between text-base tracking-wide">
                <span>{step.label}</span>
                <span>{step.value.toLocaleString()}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}