
"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Label,
} from "recharts";

const platformData = [
  { label: "Google", invites: 45, shares: 32 },
  { label: "Facebook", invites: 38, shares: 18 },
  { label: "Instagram", invites: 30, shares: 12 },
  { label: "WhatsApp", invites: 20, shares: 8 },
  { label: "Direct", invites: 15, shares: 4 },
];

const shareDistributionData = [
  { platform: "Google", percentage: 52, color: "#E63946" }, 
  { platform: "Facebook", percentage: 29, color: "#5A189A" }, 
  { platform: "Instagram", percentage: 19, color: "#E63946" }, 
];

const insightBadges = [
  { label: "Share Rate: 59.6%", color: "bg-[#FFF3C4] text-[#B45309]" },
  { label: "+8.0% vs last period", color: "bg-[#E8F9EE] text-[#166534]" },
  { label: "Top: Google", color: "bg-[#F3E9FE] text-[#5A189A]" },
  { label: "Weak: Facebook", color: "bg-[#FFE5E8] text-[#B91C1C]" },
];

const insightList = [
  "Solid share rate. Add a friendly 24-hour follow-up to boost completions. **59.6%**",
  "Up vs last period — keep same-day invites after delivery. **+8.0%**",
  "Efficiency gap between platforms; coach teams on Facebook conversions. **23 pp**",
  "**Google** contributes the largest share volume — diversify to reduce platform risk.",
  "Peak shares on — schedule nudges accordingly. **Sat, Sun (18:00–21:00)**",
];

type TextAnchor = "end" | "middle" | "start" | "inherit" | undefined;

const CustomBarTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-md border border-gray-300 bg-white p-2 text-sm shadow-md">
        <p className="font-semibold text-[#2D2A32]">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={`tooltip-${index}`} style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const CustomPieLabel = ({
  cx,
  cy,
  midAngle,
  outerRadius,
  index,
  name,
}: any) => {
  const RADIAN = Math.PI / 180;
  
  const segmentColor = shareDistributionData[index].color;
  
  const outerX = cx + outerRadius * Math.cos(-midAngle * RADIAN);
  const outerY = cy + outerRadius * Math.sin(-midAngle * RADIAN);

  const labelOffset = 95;
  const lineOffset = outerRadius * 1.08;

  let labelX, labelY, textAnchor: TextAnchor;
  let lineX1, lineY1;

  if (name === "Google") {
    labelX = cx + labelOffset;
    labelY = cy - 40;
    textAnchor = "start";
  } else if (name === "Facebook") {
    labelX = cx - labelOffset;
    labelY = cy + 55;
    textAnchor = "end";
  } else {
    labelX = cx - labelOffset;
    labelY = cy - 55;
    textAnchor = "end";
  }

  lineX1 = cx + lineOffset * Math.cos(-midAngle * RADIAN);
  lineY1 = cy + lineOffset * Math.sin(-midAngle * RADIAN);
  
  const pathData = `M${outerX},${outerY} L${lineX1},${lineY1} L${labelX},${labelY}`;

  return (
    <g>
      <path d={pathData} stroke={segmentColor} fill="none" strokeWidth={1} />
      
      {/* Label Text */}
      <text
        x={labelX}
        y={labelY}
        fill="#2D2A32"
        textAnchor={textAnchor}
        dominantBaseline="central"
        className="text-sm font-semibold tracking-tight"
      >
        {name}
      </text>
    </g>
  );
};

const RotatedTick = ({ x, y, payload }: any) => {
  if (typeof x !== "number" || typeof y !== "number" || !payload) {
    return null;
  }

  return (
    <text
      x={x}
      y={y}
      dy={10}
      textAnchor="end"
      fill="#6C6A73" 
      fontSize={12} 
      transform={`rotate(-45 ${x} ${y})`}
    >
      {payload.value}
    </text>
  );
};


export function BrandVisibility() {
  const cardShadow =
    "0px 10px 15px rgba(0,0,0,0.08), 0 0 0 1px rgba(157, 78, 221, 0.1)";

  return (
    <div
      className="flex h-full flex-col rounded-2xl border border-transparent bg-white p-6"
      style={{ boxShadow: cardShadow }}
    >
      {/* Header and Share Rate Badge */}
      <div className="-mx-6 -mt-6 mb-6 flex flex-wrap items-center justify-between gap-3 rounded-t-2xl bg-[#2FAC68] px-6 py-4 text-white shadow-[0_4px_20px_rgba(47,172,104,0.3)]">
        <div>
          <h3 className="text-xl font-bold tracking-tight">
            Review Sharing & Brand Visibility
          </h3>
          <p className="text-sm text-white/90">
            Track positive customer reviews and social media engagement
          </p>
        </div>
        {/* Share Rate Badge */}
        <span className="rounded-full bg-white/15 px-5 py-1.5 text-sm font-semibold text-white shadow-inner">
          59.6% Share Rate
        </span>
      </div>

      {/* Charts Section */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <h4 className="text-base font-semibold text-[#2D2A32]">
            Review Invites vs. Successful Shares
          </h4>
          <div className="mt-6 flex flex-col items-center">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={platformData}
                barCategoryGap="15%"
                margin={{ top: 10, right: 0, left: 40, bottom: 0 }} 
              >
                <YAxis
                  axisLine={{ stroke: "#E5E7EB", strokeWidth: 1 }}
                  tickLine={false}
                  tickFormatter={(value) => `${value}`}
                  domain={[0, 50]}
                  ticks={[0, 25, 50]}
                  orientation="left"
                  width={30}
                  tick={{ fill: "#6C6A73", fontSize: 12 }}
                  label={{ 
                    value: 'Number of Reviews', 
                    angle: -90, 
                    position: 'left', 
                    fill: '#6C6A73',
                    style: { fontSize: '12px' } 
                  }}
                />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  tick={<RotatedTick />}
                  height={60} 
                  padding={{ left: 10, right: 10 }}
                />
                <Tooltip content={<CustomBarTooltip />} />
                <Bar dataKey="invites" fill="#9D4EDD" barSize={16} radius={[10, 10, 0, 0]} name="Invites Sent" />
                <Bar dataKey="shares" fill="#3CB371" barSize={16} radius={[10, 10, 0, 0]} name="Successful Shares" />
              </BarChart>
            </ResponsiveContainer>
            {/* Custom Legend */}
            <div className="mt-4 flex gap-8 text-sm text-[#2D2A32] font-semibold">
                <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#9D4EDD]"></span> Invites Sent
                </span>
                <span className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#3CB371]"></span> Successful Shares
                </span>
            </div>
          </div>
        </div>

        {/* Share Distribution by Platform Chart (Pie Chart) */}
        <div >
          <h4 className="text-base font-semibold text-[#2D2A32]">
            Share Distribution by Platform
          </h4>
          <div className="mt-4 flex h-[220px] items-center justify-center overflow-visible">
            <ResponsiveContainer width="100%" height="100%" className="overflow-visible">
              <PieChart
                margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
                style={{ overflow: "visible" }}
              >
                <Pie
                  data={shareDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={0}
                  outerRadius={90}
                  paddingAngle={0}
                  dataKey="percentage"
                  nameKey="platform"
                  startAngle={90}
                  endAngle={-270}
                  label={CustomPieLabel}
                  labelLine={false}
                  isAnimationActive={false}
                >
                  {shareDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={({ active, payload }: any) => {
                    if (active && payload && payload.length) {
                        return (
                            <div className="rounded-md border border-gray-300 bg-white p-2 text-sm shadow-md">
                                <p className="font-semibold text-[#2D2A32]">{payload[0].name}</p>
                                <p style={{ color: payload[0].fill }}>
                                    Percentage: {payload[0].value}%
                                </p>
                            </div>
                        );
                    }
                    return null;
                }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Audit Insights Section */}
      <div className="mt-6 rounded-2xl border border-[#F3E9FE] bg-[#FAF5FF] p-4">
        <h4 className="text-base font-semibold text-[#5A189A]">
          Audit Insights
        </h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {insightBadges.map((badge) => (
            <span
              key={badge.label}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${badge.color}`}
            >
              {badge.label}
            </span>
          ))}
        </div>
        <ul className="mt-4 space-y-2 text-sm text-[#2D2A32]">
          {insightList.map((item, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#2D2A32]" />
              <span dangerouslySetInnerHTML={{ __html: item }} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}