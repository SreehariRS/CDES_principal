"use client";

import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

function ReviewStat({ label, value, iconColor }: { label: string; value: string; iconColor: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-gradient-to-br from-[#F3E9FE] to-white p-4">
      <div>
        <p className="text-sm text-[#6C6A73]">{label}</p>
        <p className="font-heading text-3xl font-bold text-[#2D2A32]">{value}</p>
      </div>
      <span className="flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: iconColor }}>
        <span className="text-xl text-white">★</span>
      </span>
    </div>
  );
}

const RAW_CHART_DATA = [10, 15, 12, 25, 8];
const CHART_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

const chartData = RAW_CHART_DATA.map((value, index) => ({
    day: CHART_LABELS[index],
    shares: value,
}));

const REQUESTED_REVIEWS = 12;
const ACTIVATED_REVIEWS = 8;
const ACTIVATION_RATE = ((ACTIVATED_REVIEWS / REQUESTED_REVIEWS) * 100).toFixed(1);

export function ReviewSharing() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#9D4EDD1a] bg-white p-6 shadow-[0px_10px_15px_rgba(0,0,0,0.08)]">
      <h3 className="font-heading text-xl font-bold text-[#2D2A32]">Google Review Sharing</h3>
      
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <ReviewStat label="Review Share Requested" value={REQUESTED_REVIEWS.toString()} iconColor="#EFB700" />
        <ReviewStat label="Review Share Activated" value={ACTIVATED_REVIEWS.toString()} iconColor="#3CB371" />
      </div>
      
      <div className="mt-6 rounded-2xl border border-[#F3E9FE] p-4">
        <div className="flex items-center justify-between">
          <h4 className="font-body text-base font-semibold text-[#2D2A32]">Shares</h4>
          <button aria-label="Share options" className="rounded-lg p-2 text-[#6C6A73] hover:bg-[#F9FAFB]">
            ☰
          </button>
        </div>
        
        <div className="relative mt-4 h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={chartData}
                    margin={{ top: 20, right: 10, left: -25, bottom: 5 }} 
                >
                    <XAxis dataKey="day" axisLine={false} tickLine={false} style={{ fontSize: '10px', fill: '#6C6A73' }} />
                    
                    <YAxis 
                        orientation="right" 
                        axisLine={false} 
                        tickLine={false} 
                        style={{ fontSize: '10px', fill: '#6C6A73' }} 
                        tickCount={4} 
                    />

                    <Tooltip 
                        cursor={{ fill: '#F3E9FE', opacity: 0.5 }} 
                        contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #E5E7EB', 
                            borderRadius: '4px',
                            fontSize: '12px'
                        }} 
                        formatter={(value) => [`${value} shares`, 'Shares']}
                    />
                    
                    <Bar 
                        dataKey="shares" 
                        fill="#EFB700" 
                        radius={[6, 6, 0, 0]} 
                        maxBarSize={60} 
                        label={{ position: 'top', fill: '#2D2A32', fontSize: '12px' }} 
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
        
        {/* Chart Legend */}
        <div className="mt-3 flex items-center gap-2 text-sm text-[#6C6A73]">
          <span className="h-3 w-3 rounded-full bg-[#EFB700]" />
          Shares
        </div>
      </div>
      
      {/* --- Audit Insights Section --- */}
      <div className="mt-6 rounded-2xl border border-[#F3E9FE] bg-[#FAF5FF] p-4">
        <div className="flex items-center gap-2 pb-3">
          <h4 className="font-body text-sm font-semibold text-[#5A189A]">
            Audit Insights – Based on Review Sharing Activity
          </h4>
        </div>
        <div className="rounded-xl border border-[#FFE5B4] bg-white p-4 text-sm text-[#2D2A32]">
          <span className="mb-2 inline-flex rounded-full bg-[#FFE5B4] px-3 py-1 text-xs font-semibold text-[#B45309]">
            Consistent
          </span>
          <p>
            Good performance — activation rate shows effective review <strong>{ACTIVATION_RATE}%</strong>{" "}
            collection. Introduce gentle follow-up reminders within 24 hours to further boost review
            completion.
          </p>
        </div>
        <p className="mt-3 text-sm text-[#6C6A73]">
          Weekly activation trend vs last week. <strong className="text-[#2D2A32]">+18%</strong>
        </p>
      </div>
    </div>
  );
}