'use client';

import React, { useState, useMemo } from 'react';
import { Invoice, RiskCategory } from '@/lib/types';
import { Search, ChevronUp, ChevronDown } from 'lucide-react';

interface CustomerTableProps {
  invoices: Invoice[];
  onRowClick: (invoice: Invoice) => void;
}

type SortField = 'customerName' | 'outstandingAmount' | 'daysPastDue' | 'riskCategory';
type SortOrder = 'asc' | 'desc';

export function CustomerTable({ invoices, onRowClick }: CustomerTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<SortField>('daysPastDue');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [selectedRisk, setSelectedRisk] = useState<RiskCategory | 'all'>('all');
  const [selectedDispute, setSelectedDispute] = useState<'all' | 'open' | 'none' | 'resolved'>('all');

  const filteredAndSorted = useMemo(() => {
    let filtered = invoices.filter((inv) => {
      const matchesSearch =
        inv.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesRisk = selectedRisk === 'all' || inv.riskCategory === selectedRisk;
      const matchesDispute = selectedDispute === 'all' || inv.disputeStatus === selectedDispute;

      return matchesSearch && matchesRisk && matchesDispute;
    });

    return filtered.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];

      if (typeof aVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal as string) : (bVal as string).localeCompare(aVal);
      }

      return sortOrder === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
    });
  }, [invoices, searchTerm, sortField, sortOrder, selectedRisk, selectedDispute]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const getRiskBadgeColor = (risk: RiskCategory) => {
    switch (risk) {
      case 'high':
        return 'bg-red-900/40 text-red-300 border-red-700';
      case 'medium':
        return 'bg-yellow-900/40 text-yellow-300 border-yellow-700';
      case 'low':
        return 'bg-green-900/40 text-green-300 border-green-700';
    }
  };

  const getDisputeBadgeColor = (status: string) => {
    if (status === 'open') return 'bg-orange-900/40 text-orange-300';
    if (status === 'resolved') return 'bg-green-900/40 text-green-300';
    return 'bg-slate-700 text-slate-300';
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronUp className="w-4 h-4 opacity-30" />;
    return sortOrder === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />;
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur-sm">
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex-1 min-w-80 relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search by customer name or invoice..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={selectedRisk}
            onChange={(e) => setSelectedRisk(e.target.value as RiskCategory | 'all')}
            className="px-3 py-2 bg-slate-700/50 border border-slate-600 rounded text-white text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Risk</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <select
            value={selectedDispute}
            onChange={(e) => setSelectedDispute(e.target.value as 'all' | 'open' | 'none' | 'resolved')}
            className="px-3 py-2 bg-slate-700/50 border border-slate-600 rounded text-white text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Disputes</option>
            <option value="none">No Dispute</option>
            <option value="open">Open</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>

        <p className="text-xs text-gray-400">Showing {filteredAndSorted.length} results</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left py-3 px-4 font-semibold hover:cursor-pointer" onClick={() => handleSort('customerName')}>
                <div className="flex items-center gap-2">
                  Customer <SortIcon field="customerName" />
                </div>
              </th>
              <th className="text-right py-3 px-4 font-semibold hover:cursor-pointer" onClick={() => handleSort('outstandingAmount')}>
                <div className="flex items-center justify-end gap-2">
                  Amount <SortIcon field="outstandingAmount" />
                </div>
              </th>
              <th className="text-right py-3 px-4 font-semibold hover:cursor-pointer" onClick={() => handleSort('daysPastDue')}>
                <div className="flex items-center justify-end gap-2">
                  Days Overdue <SortIcon field="daysPastDue" />
                </div>
              </th>
              <th className="text-center py-3 px-4 font-semibold">Risk</th>
              <th className="text-center py-3 px-4 font-semibold">Dispute</th>
              <th className="text-center py-3 px-4 font-semibold">Priority</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSorted.map((invoice) => (
              <tr
                key={invoice.customerId}
                onClick={() => onRowClick(invoice)}
                className="border-b border-slate-700/50 hover:bg-slate-700/30 cursor-pointer transition"
              >
                <td className="py-3 px-4">
                  <div className="flex flex-col">
                    <span className="font-medium">{invoice.customerName}</span>
                    <span className="text-xs text-gray-400">{invoice.invoiceNumber}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-right">
                  <span className="font-medium">₹{(invoice.outstandingAmount / 100000).toFixed(2)}L</span>
                </td>
                <td className="py-3 px-4 text-right">
                  <span className={invoice.daysPastDue > 90 ? 'text-red-400 font-semibold' : ''}>{invoice.daysPastDue} days</span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className={`px-2 py-1 rounded text-xs font-medium border ${getRiskBadgeColor(invoice.riskCategory)}`}>
                    {invoice.riskCategory.charAt(0).toUpperCase() + invoice.riskCategory.slice(1)}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getDisputeBadgeColor(invoice.disputeStatus)}`}>
                    {invoice.disputeStatus === 'none' ? 'None' : invoice.disputeStatus.charAt(0).toUpperCase() + invoice.disputeStatus.slice(1)}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span className="px-2 py-1 inline-block bg-blue-900/40 text-blue-300 rounded text-xs font-medium">
                    {Math.round(((invoice.daysPastDue + invoice.previousLatePayments * 10) / 200) * 100)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredAndSorted.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <p>No invoices match your filter criteria</p>
        </div>
      )}
    </div>
  );
}
