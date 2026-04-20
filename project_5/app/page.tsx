'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Invoice } from '@/lib/types';
import { mockInvoices } from '@/data/mock-invoices';
import { calculateKPIs, getAgingBuckets, getRiskDistribution } from '@/lib/business-logic';
import { KPIGrid } from '@/components/KPICard';
import { ChartGrid } from '@/components/Charts';
import { CustomerTable } from '@/components/CustomerTable';
import { DetailDrawer } from '@/components/DetailDrawer';

export default function Dashboard() {
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const kpis = calculateKPIs(mockInvoices);
  const agingBuckets = getAgingBuckets(mockInvoices);
  const riskDistribution = getRiskDistribution(mockInvoices);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-700/50 backdrop-blur-md bg-slate-900/80">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                AR Assist AI
              </h1>
              <p className="text-sm text-gray-400 mt-1">Collections & Dispute Resolution</p>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/about" className="text-sm text-gray-400 hover:text-blue-400 transition">
                About
              </Link>
              <div className="text-right">
                <p className="text-sm text-gray-400">Total Accounts</p>
                <p className="text-2xl font-bold">{mockInvoices.length}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* KPI Cards */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Dashboard Overview</h2>
          <KPIGrid
            totalOutstanding={kpis.totalOutstanding}
            overdueInvoices={kpis.overdueInvoices}
            highRiskAccounts={kpis.highRiskAccounts}
            openDisputes={kpis.openDisputes}
          />
        </section>

        {/* Charts */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Analytics</h2>
          <ChartGrid agingBuckets={agingBuckets} riskDistribution={riskDistribution} />
        </section>

        {/* Customer Table */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Customer Portfolio</h2>
          <CustomerTable invoices={mockInvoices} onRowClick={setSelectedInvoice} />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 mt-16 py-8 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-500">
          <p>AR Assist AI © 2025 | Enterprise Collections Management System</p>
        </div>
      </footer>

      {/* Detail Drawer */}
      <DetailDrawer invoice={selectedInvoice} onClose={() => setSelectedInvoice(null)} />
    </div>
  );
}
