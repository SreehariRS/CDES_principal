"use client"

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { getUniqueKey } from "@/utils/reactKeys";

const sentimentData = [
  { label: "Positive", value: 74.2, color: "#3CB371" }, 
  { label: "Neutral", value: 19.1, color: "#EFB700" }, 
  { label: "Negative", value: 6.7, color: "#E63946" }, 
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-md border border-gray-300 bg-white p-2 shadow-lg">
        <p className="text-sm font-semibold text-[#2D2A32]">{payload[0].name}</p>
        <p className="text-base text-[#5A189A]">
          **{payload[0].value.toFixed(1)}%**
        </p>
      </div>
    );
  }
  return null;
};

export function FeedbackSentiment() {
  const innerRadius = 70;
  const outerRadius = 70 + 35 / 2; 
  return (
    <div className="rounded-2xl bg-white p-6 shadow-xl">
      <h3 className="text-xl font-bold text-[#2D2A32] mb-6">
        Feedback Sentiment Analysis
      </h3>

      <div className="flex flex-col gap-6">
        
        <div className="flex items-center justify-center">
          <div style={{ width: 210, height: 210 }}> 
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  dataKey="value"
                  nameKey="label"
                  cx="50%" 
                  cy="50%"  
                  innerRadius={innerRadius}
                  outerRadius={innerRadius + 35}
                  startAngle={90} 
                  endAngle={-270} 
                  paddingAngle={0} 
                  isAnimationActive={true}
                >
                  {sentimentData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color} 
                      stroke={entry.color} 
                      strokeWidth={1} 
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="w-full mt-4">
          {sentimentData.map((segment, index) => (
            <div
              key={getUniqueKey(segment.label, index)}
              className="flex items-center justify-between py-1.5" 
            >
              <div className="flex items-center gap-4"> 
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: segment.color }}
                />
                <span className="text-[#2D2A32] text-lg">{segment.label}</span>
              </div>
              
              <span className="text-lg font-semibold text-[#2D2A32]">
                {segment.value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}