"use client"

import { Section } from "./Section";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const chartData = [
  { day: "Mon", rating: 8.2 },
  { day: "Tue", rating: 7.6 },
  { day: "Wed", rating: 8.4 },
  { day: "Thu", rating: 8.5 },
  { day: "Fri", rating: 6.5 },
  { day: "Sat", rating: 8.5 },
  { day: "Sun", rating: 8.9 }
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-[#E9D5FF] rounded-lg shadow-sm">
        <p className="text-[#6B7280] text-sm">{`${label}`}</p>
        <p className="text-[#9D4EDD] font-semibold">
          {`Rating: ${payload[0].value}`}
        </p>
      </div>
    );
  }
  return null;
};

// Custom dot component - kept for visual consistency with the line
const CustomDot = (props: any) => {
  const { cx, cy } = props;
  return (
    <circle 
      cx={cx} 
      cy={cy} 
      r={4} 
      fill="#9D4EDD" 
      stroke="#fff" 
      strokeWidth={2}
    />
  );
};

const CustomLegend = (props: any) => {
    const { payload } = props;
    return (
        <div className="flex justify-center mt-3 text-sm text-[#1E293B]">
            {payload.map((entry: any, index: number) => (
                <div key={`item-${index}`} className="flex items-center gap-2">
                    <span className="h-2 w-2 rotate-45 rounded-[2px] bg-[#9D4EDD]" />
                    {entry.value === 'rating' ? 'Customer Delight Rating' : entry.value}
                </div>
            ))}
        </div>
    );
};

export function ChartSection() {
  return (
    <Section className="p-0">
      {/* Container matching the uploaded image's border/shadow */}
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xl">
        <div className="flex justify-between items-start mb-4">
            <h3 className="font-sans text-2xl font-bold text-[#1E293B]">
                Customer Satisfaction Index (CSI)
            </h3>
            <div className="text-right">
                <p className="text-xs text-[#6B7280] font-semibold">Rating Calculation</p>
                <p className="text-xs text-[#6B7280]">Average of all customer ratings 1-10</p>
            </div>
        </div>
        
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Left Panel: Overall Score */}
          <div className="flex w-full max-w-xs flex-col items-center gap-4 border-r border-[#E5E7EB] pr-6">
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-1 text-3xl text-[#FFC107]">
                {"★★★★☆"}
              </div>
              <div className="flex flex-col items-center">
                <span className="font-heading text-6xl font-bold text-[#1E293B]">
                  9.6
                </span>
                <span className="text-base text-[#6B7280]">out of 10</span>
              </div>
            </div>
            {/* Gradient Bar and Text */}
            <div className="w-full max-w-sm space-y-3 pt-4">
              <div className="h-2 w-full rounded-full bg-gradient-to-r from-[#10B981] via-[#34D399] via-[#A3E635] to-[#F59E0B]" />
              <p className="text-center text-sm font-medium text-[#10B981]">
                Outstanding Performance
              </p>
            </div>
          </div>
          
          {/* Right Panel: Line Chart */}
          <div className="flex-1 pl-4">
            <div className="flex flex-col gap-2 pb-4">
              <h4 className="font-body text-lg font-bold text-[#1E293B] text-center lg:text-left">
                Daily Customer Delight Rating Trend
              </h4>
            </div>
            
            {/* Chart Area */}
            <div className="relative w-full h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={chartData}
                    // Adjusted margin to fit the Y-axis label and ticks
                    margin={{ top: 10, right: 30, left: 20, bottom: 5 }} 
                  >
                    {/* Darker grid lines to match image */}
                    <CartesianGrid 
                      stroke="#E5E7EB" 
                      strokeWidth={1} 
                      horizontal={true} 
                      vertical={false}
                    />
                    
                    <XAxis 
                      dataKey="day" 
                      // Visible Axis line, thick and purple
                      axisLine={{ stroke: '#9D4EDD', strokeWidth: 1.5 }}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#6B7280' }}
                      padding={{ left: 10, right: 10 }}
                    />
                    
                    <YAxis 
                      domain={[0, 10]}
                      axisLine={{ stroke: '#9D4EDD', strokeWidth: 1.5 }}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#6B7280' }}
                      label={{ value: 'Rating (out of 10)', angle: -90, position: 'insideLeft', dy: 40, fill: '#6B7280', fontSize: 12 }}
                    />
                    
                    <Tooltip content={<CustomTooltip />} />
                    
                    <Legend content={<CustomLegend />} layout="horizontal" verticalAlign="bottom" align="center" />
                    
                    <Line
                      type="linear"
                      dataKey="rating"
                      name="Customer Delight Rating" 
                      stroke="#9D4EDD"
                      strokeWidth={2.5}
                      dot={<CustomDot />}
                      activeDot={{ r: 6, fill: "#9D4EDD", stroke: "#fff", strokeWidth: 2 }}
                      connectNulls={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}