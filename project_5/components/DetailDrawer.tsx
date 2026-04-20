'use client';

import React, { useState } from 'react';
import { Invoice, Recommendation } from '@/lib/types';
import { calculatePriorityScore, generateOutreachMessage, generatePaymentPlan, getRecommendation, formatCurrency, formatDate } from '@/lib/business-logic';
import { X, Copy, Check } from 'lucide-react';

interface DetailDrawerProps {
  invoice: Invoice | null;
  onClose: () => void;
}

type Tab = 'summary' | 'disputes' | 'actions';

export function DetailDrawer({ invoice, onClose }: DetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<Tab>('summary');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!invoice) return null;

  const priorityScore = calculatePriorityScore(invoice);
  const outreachMessage = generateOutreachMessage(invoice);
  const paymentPlan = generatePaymentPlan(invoice);
  const recommendation = getRecommendation(invoice);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high':
        return 'text-red-400 bg-red-900/20';
      case 'medium':
        return 'text-yellow-400 bg-yellow-900/20';
      case 'low':
        return 'text-green-400 bg-green-900/20';
      default:
        return 'text-gray-400';
    }
  };

  const getRecommendationColor = (rec: Recommendation) => {
    switch (rec) {
      case 'escalate':
        return 'bg-red-900/30 border-red-700 text-red-300';
      case 'resolve-dispute':
        return 'bg-orange-900/30 border-orange-700 text-orange-300';
      case 'offer-plan':
        return 'bg-blue-900/30 border-blue-700 text-blue-300';
      case 'send-reminder':
        return 'bg-green-900/30 border-green-700 text-green-300';
      default:
        return 'bg-slate-900/30 border-slate-700 text-slate-300';
    }
  };

  const getRecommendationText = (rec: Recommendation) => {
    switch (rec) {
      case 'escalate':
        return '🔴 ESCALATE - Requires immediate management attention';
      case 'resolve-dispute':
        return '⚠️ RESOLVE DISPUTE FIRST - Address dispute before collection';
      case 'offer-plan':
        return '🟡 OFFER PAYMENT PLAN - Customer may benefit from structured payments';
      case 'send-reminder':
        return '🟢 SEND REMINDER - Friendly follow-up message';
      default:
        return 'Review action needed';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-end">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-lg h-full overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-slate-800/80 border-b border-slate-700 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">{invoice.customerName}</h2>
            <p className="text-sm text-gray-400">{invoice.invoiceNumber}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Risk & Priority Summary */}
        <div className="px-6 py-4 border-b border-slate-700 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Risk Level:</span>
            <span className={`px-3 py-1 rounded-full font-semibold text-sm ${getRiskColor(invoice.riskCategory)}`}>
              {invoice.riskCategory.toUpperCase()}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Priority Score:</span>
            <div className="flex items-center gap-2">
              <div className="w-24 bg-slate-700 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${priorityScore.score}%` }}></div>
              </div>
              <span className="font-bold">{priorityScore.score}%</span>
            </div>
          </div>
          <div className={`p-3 rounded border ${getRecommendationColor(recommendation)}`}>
            <p className="text-sm font-medium">{getRecommendationText(recommendation)}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-700">
          {(['summary', 'disputes', 'actions'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-4 text-sm font-medium transition ${
                activeTab === tab
                  ? 'border-b-2 border-blue-500 text-blue-400'
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Summary Tab */}
          {activeTab === 'summary' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-blue-300 mb-3">Invoice Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Invoice Amount:</span>
                    <span>{formatCurrency(invoice.invoiceAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Outstanding:</span>
                    <span className="font-semibold text-red-400">{formatCurrency(invoice.outstandingAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Invoice Date:</span>
                    <span>{formatDate(invoice.invoiceDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Due Date:</span>
                    <span>{formatDate(invoice.dueDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Days Past Due:</span>
                    <span className={invoice.daysPastDue > 90 ? 'text-red-400 font-semibold' : ''}>{invoice.daysPastDue} days</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-700 pt-4">
                <h3 className="font-semibold text-blue-300 mb-3">Customer Profile</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Industry:</span>
                    <span>{invoice.industry}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Region:</span>
                    <span>{invoice.region}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Credit Limit:</span>
                    <span>{formatCurrency(invoice.creditLimit)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Utilization:</span>
                    <span>{invoice.currentUtilization}%</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-700 pt-4">
                <h3 className="font-semibold text-blue-300 mb-3">Payment History</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Payment Score:</span>
                    <span>{invoice.paymentHistoryScore}/100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Avg Delay:</span>
                    <span>{invoice.averageDelayDays} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Previous Late:</span>
                    <span className="font-semibold">{invoice.previousLatePayments} times</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Last Payment:</span>
                    <span>{formatDate(invoice.lastPaymentDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Last Contact:</span>
                    <span>{formatDate(invoice.lastContactDate)}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-700 pt-4">
                <h3 className="font-semibold text-blue-300 mb-3">Priority Score Reasoning</h3>
                <ul className="space-y-2 text-sm">
                  {priorityScore.reasoning.map((reason, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300">
                      <span className="text-blue-400 mt-1">•</span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Disputes Tab */}
          {activeTab === 'disputes' && (
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-blue-300">Dispute Status</h3>
                  <span
                    className={`px-3 py-1 rounded text-xs font-medium ${
                      invoice.disputeStatus === 'open'
                        ? 'bg-orange-900/40 text-orange-300'
                        : invoice.disputeStatus === 'resolved'
                          ? 'bg-green-900/40 text-green-300'
                          : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {invoice.disputeStatus === 'none' ? 'No Dispute' : invoice.disputeStatus.toUpperCase()}
                  </span>
                </div>

                {invoice.disputeStatus !== 'none' && invoice.disputeReason && (
                  <div className="bg-slate-700/30 border border-slate-600 rounded p-4 mt-3">
                    <p className="text-sm font-medium mb-2">Reason:</p>
                    <p className="text-sm text-gray-300">{invoice.disputeReason}</p>
                  </div>
                )}

                {invoice.disputeStatus === 'none' && (
                  <div className="bg-green-900/20 border border-green-700 rounded p-4 mt-3">
                    <p className="text-sm text-green-300">✓ No disputes on record for this customer.</p>
                  </div>
                )}
              </div>

              <div className="border-t border-slate-700 pt-4">
                <h3 className="font-semibold text-blue-300 mb-3">Account Owner</h3>
                <p className="text-sm">{invoice.accountOwner}</p>
              </div>

              <div className="border-t border-slate-700 pt-4">
                <h3 className="font-semibold text-blue-300 mb-3">Response Status</h3>
                <span
                  className={`inline-block px-3 py-1 rounded text-xs font-medium ${
                    invoice.responseStatus === 'not-contacted'
                      ? 'bg-red-900/40 text-red-300'
                      : invoice.responseStatus === 'contacted'
                        ? 'bg-yellow-900/40 text-yellow-300'
                        : invoice.responseStatus === 'promised'
                          ? 'bg-blue-900/40 text-blue-300'
                          : 'bg-purple-900/40 text-purple-300'
                  }`}
                >
                  {invoice.responseStatus === 'not-contacted'
                    ? 'Not Contacted'
                    : invoice.responseStatus === 'contacted'
                      ? 'Contacted'
                      : invoice.responseStatus === 'promised'
                        ? 'Promised Payment'
                        : 'Payment Pending'}
                </span>
              </div>
            </div>
          )}

          {/* Actions Tab */}
          {activeTab === 'actions' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-blue-300 mb-3">Generate Outreach Message</h3>
                <div className="bg-slate-700/30 border border-slate-600 rounded p-3 space-y-2">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Subject:</p>
                    <div className="flex items-start gap-2">
                      <p className="text-sm flex-1">{outreachMessage.subject}</p>
                      <button
                        onClick={() => handleCopy(outreachMessage.subject, 'subject')}
                        className="p-1 hover:bg-slate-600 rounded transition mt-1"
                      >
                        {copiedField === 'subject' ? (
                          <Check className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Message:</p>
                    <div className="flex items-start gap-2">
                      <p className="text-sm flex-1 whitespace-pre-wrap">{outreachMessage.body}</p>
                      <button
                        onClick={() => handleCopy(outreachMessage.body, 'body')}
                        className="p-1 hover:bg-slate-600 rounded transition"
                      >
                        {copiedField === 'body' ? (
                          <Check className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="pt-2">
                    <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                      outreachMessage.tone === 'friendly'
                        ? 'bg-green-900/40 text-green-300'
                        : outreachMessage.tone === 'firm'
                          ? 'bg-yellow-900/40 text-yellow-300'
                          : 'bg-red-900/40 text-red-300'
                    }`}>
                      Tone: {outreachMessage.tone.charAt(0).toUpperCase() + outreachMessage.tone.slice(1)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-700 pt-4">
                <h3 className="font-semibold text-blue-300 mb-3">Payment Plan Eligibility</h3>
                <div className="space-y-3">
                  <div className="bg-slate-700/30 border border-slate-600 rounded p-3">
                    <p className={`font-medium text-sm mb-2 ${paymentPlan.isEligible ? 'text-green-400' : 'text-red-400'}`}>
                      {paymentPlan.isEligible ? '✓ ELIGIBLE FOR PAYMENT PLAN' : '✗ NOT ELIGIBLE'}
                    </p>
                    {!paymentPlan.isEligible && paymentPlan.reason && (
                      <p className="text-xs text-gray-300">{paymentPlan.reason}</p>
                    )}
                  </div>

                  {paymentPlan.isEligible && (
                    <>
                      <div className="space-y-2">
                        {paymentPlan.installments.map((inst) => (
                          <div key={inst.number} className="bg-blue-900/20 border border-blue-700 rounded p-2">
                            <div className="flex justify-between text-sm">
                              <span>Installment {inst.number}</span>
                              <span className="font-semibold">{formatCurrency(inst.amount)}</span>
                            </div>
                            <div className="text-xs text-gray-400 mt-1">Due: {inst.dueDate}</div>
                          </div>
                        ))}
                      </div>

                      <div className="bg-slate-700/30 rounded p-2 text-xs">
                        <p className="text-gray-400 mb-1">Duration: {paymentPlan.totalDuration} days</p>
                      </div>
                    </>
                  )}

                  <div className="space-y-1">
                    {paymentPlan.validations.map((validation, idx) => (
                      <p key={idx} className="text-xs text-gray-300">
                        {validation}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Action Buttons */}
        <div className="border-t border-slate-700 p-6 bg-slate-800/50 grid grid-cols-2 gap-3">
          <button className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded text-sm font-medium transition">
            📧 Send Message
          </button>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm font-medium transition">
            💰 Create Plan
          </button>
        </div>
      </div>
    </div>
  );
}
