'use client';

import React from 'react';
import { TrendingUp, AlertTriangle, DollarSign, CheckCircle } from 'lucide-react';
import { formatCompactINR } from '@/lib/business-logic';

interface KPICardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  color: 'blue' | 'red' | 'yellow' | 'green';
}

export function KPICard({ title, value, icon, trend, color }: KPICardProps) {
  const colorMap = {
    blue: 'bg-blue-500/10 text-blue-500 border-blue-200',
    red: 'bg-red-500/10 text-red-500 border-red-200',
    yellow: 'bg-yellow-500/10 text-yellow-500 border-yellow-200',
    green: 'bg-green-500/10 text-green-500 border-green-200',
  };

  return (
    <div className={`border rounded-lg p-6 ${colorMap[color]} backdrop-blur-sm`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-400">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {trend && <p className="text-xs text-gray-500 mt-2">{trend}</p>}
        </div>
        <div className="text-2xl">{icon}</div>
      </div>
    </div>
  );
}

interface KPIGridProps {
  totalOutstanding: number;
  overdueInvoices: number;
  highRiskAccounts: number;
  openDisputes: number;
}

export function KPIGrid({
  totalOutstanding,
  overdueInvoices,
  highRiskAccounts,
  openDisputes,
}: KPIGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <KPICard
        title="Total Outstanding"
        value={formatCompactINR(totalOutstanding)}
        icon={<DollarSign />}
        color="blue"
        trend="+5% from last month"
      />
      <KPICard
        title="Overdue Invoices"
        value={overdueInvoices}
        icon={<TrendingUp />}
        color="yellow"
        trend={`${Math.round((overdueInvoices / 20) * 100)}% of total`}
      />
      <KPICard
        title="High Risk Accounts"
        value={highRiskAccounts}
        icon={<AlertTriangle />}
        color="red"
        trend="Require immediate attention"
      />
      <KPICard
        title="Open Disputes"
        value={openDisputes}
        icon={<CheckCircle />}
        color="green"
        trend="In resolution process"
      />
    </div>
  );
}
