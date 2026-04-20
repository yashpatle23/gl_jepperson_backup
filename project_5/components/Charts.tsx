'use client';

import React from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatIndianNumber } from '@/lib/business-logic';

interface ChartData {
  name: string;
  value: number;
  amount?: number;
}

interface ChartGridProps {
  agingBuckets: ChartData[];
  riskDistribution: ChartData[];
}

const COLORS = {
  aging: ['#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'],
  risk: ['#10b981', '#f59e0b', '#ef4444'],
};

export function ChartGrid({ agingBuckets, riskDistribution }: ChartGridProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <AgingBucketsChart data={agingBuckets} />
      <RiskDistributionChart data={riskDistribution} />
    </div>
  );
}

export function AgingBucketsChart({ data }: { data: ChartData[] }) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
      <h3 className="font-semibold text-lg mb-4">Aging Analysis</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
          <XAxis dataKey="name" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '0.5rem',
            }}
            formatter={(value) => `${value} invoices`}
          />
          <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 text-xs text-gray-400 space-y-1">
        {data.map((item) => (
          <div key={item.name} className="flex justify-between">
            <span>{item.name}</span>
            <span>₹{formatIndianNumber(item.amount || 0)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RiskDistributionChart({ data }: { data: ChartData[] }) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
      <h3 className="font-semibold text-lg mb-4">Risk Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={(entry) => `${entry.name}: ${entry.value}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS.risk[index]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '0.5rem',
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-4 text-xs text-gray-400 space-y-1">
        {data.map((item, idx) => (
          <div key={item.name} className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.risk[idx] }}></span>
              <span>{item.name}</span>
            </div>
            <span>₹{formatIndianNumber(item.amount || 0)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
