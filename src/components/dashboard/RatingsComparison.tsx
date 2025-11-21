"use client";

import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { SimpleDropdown } from "@/components/ui/SimpleDropdown";

// Mock dataset for customer ratings comparison with formatted names
const chartData = [
  { name: "Recommend Us?", value: 9.0, color: "#3CB371", fullName: "You Recommend Us?" },
  { name: "Bill\nExplanation", value: 6.9, color: "#EFB700", fullName: "Bill Explanation" },
  { name: "Clean &\nFinish", value: 9.1, color: "#3CB371", fullName: "Clean & Finish" },
  { name: "Complaint\nResolution", value: 7.6, color: "#EFB700", fullName: "Complaint Resolution" },
  { name: "Supervisor\nCourtesy", value: 5.2, color: "#E63946", fullName: "Supervisor Courtesy" },
];

const insights = [
  { text: "Highest Performing Experience Area: Clean & Finish - 9.1 (Excellent)", color: "text-[#3CB371]" },
  { text: "Experience Balance Indicator: Variation between highest and lowest rating: 3.9 points", color: "text-[#F97316]" },
  { text: "Customer Delight Strength: 3 out of 5 areas rated “Satisfactory” or above (≥6)", color: "text-[#3CB371]" },
  { text: "Lowest Performing Experience Area: Supervisor Courtesy - 5.2 (Needs Attention)", color: "text-[#E63946]" },
  { text: "Priority Risk Category: Staff Courtesy and Complaint Resolution", color: "text-[#E63946]" },
  { text: "Overall Experience Index: Average of all ratings: 7.4 (Satisfactory)", color: "text-[#F97316]" },
];

const dateRangeOptions = [
  { label: "Today", value: "today" },
  { label: "Yesterday", value: "yesterday" },
  { label: "Week", value: "week" },
  { label: "Month", value: "month" },
];

// Custom tooltip component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const dataItem = chartData.find(item => item.name === label);
    return (
      <div className="bg-white p-3 border border-[#E9D5FF] rounded-lg shadow-sm">
        <p className="text-[#6B7280] text-sm font-medium">{dataItem?.fullName}</p>
        <p className="text-[#2D2A32] font-semibold">
          Rating: {payload[0].value}
        </p>
      </div>
    );
  }
  return null;
};

// Custom label component for bar values
const CustomBarLabel = ({ x, y, width, value }: any) => {
  return (
    <text 
      x={x + width / 2} 
      y={y - 8} 
      fill="#2D2A32" 
      textAnchor="middle" 
      className="font-heading text-lg font-bold"
    >
      {value.toFixed(1)}
    </text>
  );
};

// Custom tick component for multi-line labels
const CustomXAxisTick = ({ x, y, payload }: any) => {
  const lines = payload.value.split('\n');
  
  return (
    <g transform={`translate(${x},${y})`}>
      {lines.map((line: string, index: number) => (
        <text
          key={index}
          x={0}
          y={index * 12 + 5}
          textAnchor="middle"
          fill="#6C6A73"
          fontSize={12}
          fontWeight={500}
        >
          {line}
        </text>
      ))}
    </g>
  );
};

export function RatingsComparison() {
  const [selectedRange, setSelectedRange] = useState<string>(dateRangeOptions[0].value);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.1),0px_4px_6px_rgba(0,0,0,0.1)]">
      <div className="flex items-start justify-between gap-4 pb-6">
        <div>
          <h3 className="font-heading text-xl font-bold text-[#2D2A32]">
            Customer Ratings Comparison
          </h3>
          <p className="text-sm text-[#6C6A73]">Daily Overview</p>
        </div>
        <SimpleDropdown
          options={dateRangeOptions}
          value={selectedRange}
          onChange={setSelectedRange}
          menuClassName="z-50"
        />
      </div>
      
      {/* Recharts Bar Chart */}
      <div className="h-64 w-full pb-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 30, right: 20, left: 20, bottom: 40 }}
            barSize={48}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              vertical={false}
              stroke="#F3F4F6"
            />
            <XAxis 
              dataKey="name"
              axisLine={false}
              tickLine={false}
              interval={0}
              tick={<CustomXAxisTick />}
              height={60}
            />
            <YAxis 
              domain={[0, 10]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#6C6A73' }}
              tickCount={6}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar 
              dataKey="value" 
              radius={[8, 8, 0, 0]}
              label={<CustomBarLabel />}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-6 pb-6 text-xs text-[#6C6A73]">
        <Legend label="1-5 Needs Attention" color="#E63946" />
        <Legend label="6-8 Satisfactory" color="#EFB700" />
        <Legend label="9-10 Excellent" color="#3CB371" />
      </div>
      <div className="rounded-xl border border-[#E0D9F5] bg-[#FAF9FF] p-4 shadow-inner">
        <h4 className="pb-3 font-body text-sm font-semibold text-[#5A189A]">
          Audit Insights - Based on Question Rating Comparison
        </h4>
        <div className="grid gap-3 md:grid-cols-2">
          {insights.map((insight, index) => (
            <p key={insight.text} className={`flex items-start gap-2 text-sm ${insight.color}`}>
              <span className="font-semibold text-[#2D2A32]">{index + 1}.</span>
              <span>{insight.text}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function Legend({ label, color }: { label: string; color: string }) {
  return (
    <span className="flex items-center gap-2">
      <span className="h-3 w-5 rounded-full" style={{ backgroundColor: color }} />
      {label}
    </span>
  );
}