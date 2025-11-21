"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Mock Data (unchanged)
const trafficData = [
  { hour: "9AM", traffic: 15 },
  { hour: "10AM", traffic: 20 },
  { hour: "11AM", traffic: 30 },
  { hour: "12PM", traffic: 35 },
  { hour: "1PM", traffic: 50 },
  { hour: "2PM", traffic: 58 },
  { hour: "3PM", traffic: 60 },
  { hour: "4PM", traffic: 53 },
  { hour: "5PM", traffic: 40 },
  { hour: "6PM", traffic: 30 },
];

// Custom Tooltip (unchanged)
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-md border border-[#9D4EDD] bg-white p-2 shadow-lg">
        <p className="text-sm font-semibold text-[#2D2A32]">Time: {label}</p>
        <p className="text-sm text-[#9D4EDD]">
          Customer Count: **{payload[0].value.toFixed(0)}**
        </p>
      </div>
    );
  }
  return null;
};

export function FeedbackTraffic() {
  return (
    <div className="rounded-2xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.08)]">
      <h3 className="font-heading text-xl font-bold text-[#2D2A32]">
        Feedback Traffic by Hour
      </h3>
      <div className="mt-6">
        
        {/* Chart Container */}
        <div style={{ width: '100%', height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart 
              data={trafficData}
              // IMPORTANT FIX: Increase left margin significantly to ensure the Y-Axis label and title are visible.
              margin={{ top: 10, right: 10, left: 20, bottom: 0 }} 
            >
              
              {/* Grid Lines (0, 50, 100) */}
              <CartesianGrid 
                horizontal 
                vertical={false} 
                stroke="#E5E7EB" 
                strokeDasharray="0"
              />

              {/* X-Axis (Hours) */}
              <XAxis 
                dataKey="hour" 
                axisLine={true} 
                tickLine={false} 
                interval={0} 
                tick={{ fill: "#6C6A73", fontSize: 12 }} 
                dy={10} 
              />

              {/* Y-Axis (Customer Count) - FIX APPLIED */}
              <YAxis 
                dataKey="traffic"
                domain={[0, 100]} 
                tickCount={3} 
                axisLine={false} 
                tickLine={false} 
                
                // IMPORTANT FIX: Ensure text fill color is explicitly dark
                tick={{ fill: "#6C6A73", fontSize: 12 }} 
                width={45} // Increased width for the title
                
                // Add the Y-Axis title "Customer Count"
                label={{ 
                  value: 'Customer Count', 
                  angle: -90, 
                  position: 'insideLeft', 
                  fill: '#2D2A32', // Explicitly set dark fill color for the label
                  style: { textAnchor: 'middle' },
                  offset: -10 // Adjusted offset to pull the text away from the numbers
                }}
              />

              {/* Tooltip for interactivity */}
              <Tooltip content={<CustomTooltip />} />

              {/* Area Component */}
              <Area 
                type="monotone" 
                dataKey="traffic"
                stroke="#9D4EDD"
                strokeWidth={3}
                fill="#9D4EDD"
                fillOpacity={0.25}
                dot={{ r: 5, fill: "#9D4EDD", strokeWidth: 0 }}
                activeDot={{ r: 7 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        {/* Insight Box */}
        <div className="mt-4 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-3 text-sm">
          <p className="font-semibold text-[#2D2A32]">Peak Hours: 2:00 PM - 4:00 PM</p>
          <p className="text-[#6C6A73]">Consider additional staff during peak times</p>
        </div>
      </div>
    </div>
  );
}