"use client"

import { Section } from "./Section";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Mock dataset for customer delight ratings
const chartData = [
  { day: "Mon", rating: 9.2 },
  { day: "Tue", rating: 7.6 },
  { day: "Wed", rating: 9.4 },
  { day: "Thu", rating: 9.8 },
  { day: "Fri", rating: 8.5 },
  { day: "Sat", rating: 9.7 },
  { day: "Sun", rating: 9.9 }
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

// Custom dot component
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

export function ChartSection() {
  return (
    <Section className="pb-6">
      <div className="rounded-3xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_1px_2px_rgba(0,0,0,0.06)]">
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="flex w-full max-w-[420px] flex-col items-center gap-4">
            <h3 className="w-full font-heading text-2xl font-bold text-[#2D2A32]">
              Customer Satisfaction Index (CSI)
            </h3>
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-1 text-3xl text-[#F59E0B]">
                {"★★★★☆"}
              </div>
              <div className="flex flex-col items-center">
                <span className="font-heading text-6xl font-bold text-[#2D2A32]">
                  9.6
                </span>
                <span className="text-base text-[#6B7280]">out of 10</span>
              </div>
            </div>
            <div className="w-full max-w-sm space-y-3">
              <div className="h-2 w-full rounded-full bg-gradient-to-r from-[#10B981] via-[#34D399] via-[#A3E635] to-[#F59E0B]" />
              <p className="text-center text-sm font-medium text-[#10B981]">
                Outstanding Performance
              </p>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex flex-col gap-2 pb-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <h4 className="font-body text-lg font-semibold text-[#2D2A32]">
                  Daily Customer Delight Rating Trend
                </h4>
                <p className="text-xs text-[#6B7280]">Average of all customer ratings 1-10</p>
              </div>
            </div>
            <div className="relative w-full overflow-hidden rounded-2xl bg-[#FAF5FF] px-4 pb-4 pt-6">
              <div className="pointer-events-none absolute left-4 top-6 flex h-[160px] flex-col justify-between text-xs text-[#6B7280]">
                <span>10</span>
                <span>5</span>
                <span>0</span>
              </div>
              <div className="pl-10 h-[160px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={chartData}
                    margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid 
                      stroke="#E9D5FF" 
                      strokeWidth={1} 
                      horizontal={true} 
                      vertical={false}
                    />
                    <XAxis 
                      dataKey="day" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#6B7280' }}
                      padding={{ left: 0, right: 0 }}
                    />
                    <YAxis 
                      domain={[0, 10]}
                      axisLine={false}
                      tickLine={false}
                      tick={false}
                      width={0}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      type="linear"
                      dataKey="rating"
                      stroke="#9D4EDD"
                      strokeWidth={2.5}
                      dot={<CustomDot />}
                      activeDot={{ r: 6, fill: "#9D4EDD", stroke: "#fff", strokeWidth: 2 }}
                      connectNulls={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-3 flex justify-between text-xs text-[#6B7280]">
                {weekdays.map((day) => (
                  <span key={day} className="flex-1 text-center">
                    {day}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-[#6B7280]">
              <span className="h-2 w-2 rotate-45 rounded-[2px] bg-[#9D4EDD]" />
              Customer Delight Rating
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}