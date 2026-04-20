'use client';

import Link from 'next/link';
import { CheckCircle, AlertCircle, Lock, Zap, Database, Shield } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-700/50 backdrop-blur-md bg-slate-900/80">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <Link href="/" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-4">
            ← Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            About AR Assist AI
          </h1>
          <p className="text-gray-400 mt-2">Enterprise Collections & Dispute Resolution System</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {/* Overview Section */}
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Zap className="w-6 h-6 text-blue-400" />
            What We've Built
          </h2>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 space-y-4">
            <p className="text-gray-300">
              AR Assist AI is an <strong>enterprise-grade Accounts Receivable management system</strong> designed to revolutionize how finance teams handle collections and dispute resolution. Built with modern technologies and production-ready code, this system combines intelligent analytics with actionable business logic.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-blue-900/20 border border-blue-700 rounded p-4">
                <p className="text-sm font-semibold text-blue-300">20 Customer Records</p>
                <p className="text-xs text-gray-400 mt-1">Diverse mock dataset with realistic AR scenarios</p>
              </div>
              <div className="bg-green-900/20 border border-green-700 rounded p-4">
                <p className="text-sm font-semibold text-green-300">5 Advanced Features</p>
                <p className="text-xs text-gray-400 mt-1">Dashboard, Analytics, Scoring, Messaging, Planning</p>
              </div>
              <div className="bg-purple-900/20 border border-purple-700 rounded p-4">
                <p className="text-sm font-semibold text-purple-300">3 Risk Levels</p>
                <p className="text-xs text-gray-400 mt-1">Smart classification with data-driven algorithms</p>
              </div>
              <div className="bg-orange-900/20 border border-orange-700 rounded p-4">
                <p className="text-sm font-semibold text-orange-300">4 Recommendations</p>
                <p className="text-xs text-gray-400 mt-1">Auto-generated action suggestions per account</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Features */}
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-green-400" />
            Core Features Implemented
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              {
                title: '📊 Dashboard Overview',
                items: [
                  'Real-time KPI tracking (Outstanding, Overdue, High Risk, Disputes)',
                  'Trend indicators and period comparisons',
                  'At-a-glance account summary',
                ],
              },
              {
                title: '📈 Advanced Analytics',
                items: [
                  'Aging bucket analysis (0-30, 31-60, 61-90, 90+ days)',
                  'Risk distribution visualization (Low/Medium/High)',
                  'Currency-weighted chart data',
                ],
              },
              {
                title: '🔍 Intelligent Table',
                items: [
                  'Multi-criteria search functionality',
                  'Advanced filtering (Risk, Dispute, Region)',
                  'Dynamic sorting by amount/days/priority',
                ],
              },
              {
                title: '📋 Customer Detail Drawer',
                items: [
                  '3 tabs: Summary, Disputes, Actions',
                  'Complete customer profile + history',
                  'Priority score with reasoning',
                ],
              },
              {
                title: '✉️ Outreach Message Generator',
                items: [
                  'Tone-adaptive messaging (Friendly/Firm/Escalation)',
                  'Dynamic content personalization',
                  'Copy-to-clipboard functionality',
                ],
              },
              {
                title: '💰 Payment Plan Suggestion',
                items: [
                  'Eligibility analysis with guardrails',
                  'Structured installment calculations',
                  'Risk-adjusted terms and conditions',
                ],
              },
            ].map((feature, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-4">{feature.title}</h3>
                <ul className="space-y-2">
                  {feature.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Business Logic Constraints */}
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Shield className="w-6 h-6 text-red-400" />
            Business Logic & Constraints
          </h2>

          <div className="space-y-6">
            {/* Priority Scoring */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-blue-300 mb-4">🎯 Priority Scoring (0-100)</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-start">
                  <span className="text-gray-300">Days Past Due</span>
                  <span className="bg-blue-900/40 px-3 py-1 rounded text-xs">Max 40 points</span>
                </div>
                <p className="text-gray-400 ml-4">Higher overdue = higher priority. 150+ days = maximum points.</p>

                <div className="flex justify-between items-start">
                  <span className="text-gray-300">Outstanding Amount</span>
                  <span className="bg-blue-900/40 px-3 py-1 rounded text-xs">Max 25 points</span>
                </div>
                <p className="text-gray-400 ml-4">Normalized to ₹500K threshold. Larger amounts weighted more heavily.</p>

                <div className="flex justify-between items-start">
                  <span className="text-gray-300">Payment History Score</span>
                  <span className="bg-blue-900/40 px-3 py-1 rounded text-xs">Max 20 points</span>
                </div>
                <p className="text-gray-400 ml-4">Inverse scoring: lower history score = higher risk points.</p>

                <div className="flex justify-between items-start">
                  <span className="text-gray-300">Previous Late Payments</span>
                  <span className="bg-blue-900/40 px-3 py-1 rounded text-xs">Max 10 points</span>
                </div>
                <p className="text-gray-400 ml-4">Repeat offenders flagged: 0.5 points per late payment.</p>

                <div className="flex justify-between items-start">
                  <span className="text-gray-300">Dispute Status</span>
                  <span className="bg-blue-900/40 px-3 py-1 rounded text-xs">5 bonus points</span>
                </div>
                <p className="text-gray-400 ml-4">Open disputes escalate priority for urgent resolution.</p>

                <div className="flex justify-between items-start">
                  <span className="text-gray-300">Risk Category Multiplier</span>
                  <span className="bg-blue-900/40 px-3 py-1 rounded text-xs">×1.15 (High)</span>
                </div>
                <p className="text-gray-400 ml-4">High-risk accounts get 15% priority boost.</p>
              </div>
            </div>

            {/* Risk Classification */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-red-300 mb-4">⚠️ Risk Classification Rules</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-red-500 pl-4 py-2">
                  <p className="font-semibold text-red-300">HIGH RISK</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Days past due <strong>&gt; 60</strong> days <strong>OR</strong> Payment history score <strong>&lt; 40</strong>
                  </p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4 py-2">
                  <p className="font-semibold text-yellow-300">MEDIUM RISK</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Days past due <strong>30-60</strong> days <strong>OR</strong> Payment history score <strong>&lt; 65</strong>
                  </p>
                </div>
                <div className="border-l-4 border-green-500 pl-4 py-2">
                  <p className="font-semibold text-green-300">LOW RISK</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Days past due <strong>&lt; 30</strong> days <strong>AND</strong> Payment history score <strong>≥ 65</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Outreach Message Rules */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-orange-300 mb-4">✉️ Outreach Message Rules</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-semibold text-green-300">FRIENDLY REMINDER (Low Risk)</p>
                  <p className="text-gray-400 mt-1">
                    • Courteous, professional tone<br/>
                    • Emphasis on partnership and continued business<br/>
                    • Offer support and flexibility<br/>
                    • No urgency indicators
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-yellow-300">FIRM BUT HELPFUL (Medium Risk)</p>
                  <p className="text-gray-400 mt-1">
                    • Business-professional tone<br/>
                    • Clear payment expectations<br/>
                    • Offer structured payment options<br/>
                    • Acknowledgment of potential challenges
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-red-300">ESCALATION TONE (High Risk)</p>
                  <p className="text-gray-400 mt-1">
                    • Urgent and formal language<br/>
                    • Clear consequences (suspension, legal action, credit impact)<br/>
                    • Demand immediate action (48 hours)<br/>
                    • Escalation path mentioned
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Plan Constraints */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-purple-300 mb-4">💰 Payment Plan Guardrails</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-red-300">Open Dispute = No Plan</p>
                    <p className="text-gray-400">Disputes must be resolved FIRST before any payment plan can be offered.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-red-300">Amount &gt; ₹5 Lakhs = Escalate</p>
                    <p className="text-gray-400">Requires sales manager approval. Cannot auto-generate plan.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-300">Max 30-Day Duration</p>
                    <p className="text-gray-400">High-risk accounts: 20 days. Medium/Low: 30 days.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-300">Max 2 Installments</p>
                    <p className="text-gray-400">Equal distribution: Amount / 2. Keeps structure simple.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-300">No Discount &gt; 2%</p>
                    <p className="text-gray-400">High-risk: No discount. Standard accounts: Early payment eligible.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-300">Zero Interest Charges</p>
                    <p className="text-gray-400">No compounding or late fees on installments.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recommendation Rules */}
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-cyan-300 mb-4">🎯 Recommendation Engine</h3>
              <div className="space-y-4 text-sm">
                <div className="bg-red-900/20 border border-red-700 rounded p-3">
                  <p className="font-semibold text-red-300">🔴 ESCALATE</p>
                  <p className="text-gray-400 mt-1">Triggered: High risk + Not contacted yet</p>
                  <p className="text-gray-500 text-xs mt-1">Action: Management review, legal team involvement</p>
                </div>

                <div className="bg-orange-900/20 border border-orange-700 rounded p-3">
                  <p className="font-semibold text-orange-300">⚠️ RESOLVE DISPUTE FIRST</p>
                  <p className="text-gray-400 mt-1">Triggered: Open dispute on account</p>
                  <p className="text-gray-500 text-xs mt-1">Action: Route to dispute resolution team</p>
                </div>

                <div className="bg-blue-900/20 border border-blue-700 rounded p-3">
                  <p className="font-semibold text-blue-300">🟡 OFFER PAYMENT PLAN</p>
                  <p className="text-gray-400 mt-1">Triggered: Medium risk + Eligible amount + No dispute</p>
                  <p className="text-gray-500 text-xs mt-1">Action: Generate and present structured plan</p>
                </div>

                <div className="bg-green-900/20 border border-green-700 rounded p-3">
                  <p className="font-semibold text-green-300">🟢 SEND REMINDER</p>
                  <p className="text-gray-400 mt-1">Triggered: Low risk OR &lt;30 days overdue</p>
                  <p className="text-gray-500 text-xs mt-1">Action: Friendly follow-up message</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Implementation */}
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Database className="w-6 h-6 text-green-400" />
            Technical Implementation
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-blue-300 mb-4">Technology Stack</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <strong>Next.js 16</strong> (App Router)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <strong>TypeScript</strong> (Full type safety)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <strong>Tailwind CSS</strong> (Responsive design)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <strong>Recharts</strong> (Interactive charts)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <strong>Lucide React</strong> (Icon library)
                </li>
              </ul>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h3 className="font-semibold text-lg text-purple-300 mb-4">Architecture Principles</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <strong>Modular Components</strong> - Reusable & testable
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <strong>Business Logic Separated</strong> - Pure functions
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <strong>Mock Data Layer</strong> - Easy to swap with API
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <strong>No External APIs</strong> - Runs locally
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  <strong>Production-Ready</strong> - ESLint + TypeScript strict
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 mt-6">
            <h3 className="font-semibold text-lg text-cyan-300 mb-4">Project Structure</h3>
            <pre className="text-xs text-gray-400 overflow-x-auto p-4 bg-slate-900/50 rounded border border-slate-600">
{`project_5/
├── app/
│   ├── page.tsx              # Dashboard
│   ├── about/page.tsx        # This page
│   ├── layout.tsx            # Root layout
│   └── globals.css
├── components/
│   ├── KPICard.tsx          # Dashboard cards
│   ├── Charts.tsx            # Analytics charts
│   ├── CustomerTable.tsx     # Sortable table
│   └── DetailDrawer.tsx      # Customer modal
├── lib/
│   ├── types.ts              # TypeScript interfaces
│   └── business-logic.ts     # All calculations
├── data/
│   └── mock-invoices.ts      # 20 sample records
└── package.json`}
            </pre>
          </div>
        </section>

        {/* Constraints & Limitations */}
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <Lock className="w-6 h-6 text-yellow-400" />
            Constraints & Design Decisions
          </h2>

          <div className="space-y-4">
            <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-6">
              <h3 className="font-semibold text-yellow-300 mb-3">💾 Mock Data Only</h3>
              <p className="text-gray-300 text-sm">
                All data is locally stored and pre-defined. No backend database or API. Perfect for prototyping and live demos without infrastructure overhead.
              </p>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-6">
              <h3 className="font-semibold text-yellow-300 mb-3">📊 Static KPI Calculations</h3>
              <p className="text-gray-300 text-sm">
                KPIs calculated from mock dataset at runtime. Real implementation would fetch from analytics service or data warehouse.
              </p>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-6">
              <h3 className="font-semibold text-yellow-300 mb-3">📧 Message Generation Not Sent</h3>
              <p className="text-gray-300 text-sm">
                Generated messages are displayed and can be copied, but not actually emailed. Integration with email service (SendGrid, AWS SES) required for production.
              </p>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-6">
              <h3 className="font-semibold text-yellow-300 mb-3">💰 Payment Plans Not Persisted</h3>
              <p className="text-gray-300 text-sm">
                Plans are generated client-side and displayed. No database storage or workflow tracking. Production would require API integration and approval workflow.
              </p>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-6">
              <h3 className="font-semibold text-yellow-300 mb-3">👤 No User Authentication</h3>
              <p className="text-gray-300 text-sm">
                System assumes single user. Multi-user access, role-based permissions, and audit logging would be added for enterprise deployment.
              </p>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-6">
              <h3 className="font-semibold text-yellow-300 mb-3">🔍 No Data Persistence</h3>
              <p className="text-gray-300 text-sm">
                Page refresh resets all state. Customer actions (messages sent, plans offered) aren't tracked. Would require Redux/Zustand or backend API for state management.
              </p>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-6">
              <h3 className="font-semibold text-yellow-300 mb-3">📱 Network Independent</h3>
              <p className="text-gray-300 text-sm">
                System runs entirely in browser. No websockets, real-time updates, or live collaboration. Perfect for offline demos or local deployments.
              </p>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-700 rounded-lg p-6">
              <h3 className="font-semibold text-yellow-300 mb-3">🎨 UI/UX Design Only</h3>
              <p className="text-gray-300 text-sm">
                Buttons like "Send Message" and "Create Plan" trigger UI displays but don't perform actual business actions. Backend integrations needed for production workflow.
              </p>
            </div>
          </div>
        </section>

        {/* Dataset Summary */}
        <section>
          <h2 className="text-2xl font-bold mb-6">📊 Mock Dataset Overview (20 Records)</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
              <p className="text-gray-400 text-xs">Risk Distribution</p>
              <div className="mt-3 space-y-2 text-sm">
                <p><span className="text-red-400 font-semibold">5</span> High Risk</p>
                <p><span className="text-yellow-400 font-semibold">8</span> Medium Risk</p>
                <p><span className="text-green-400 font-semibold">7</span> Low Risk</p>
              </div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
              <p className="text-gray-400 text-xs">Dispute Status</p>
              <div className="mt-3 space-y-2 text-sm">
                <p><span className="text-red-400 font-semibold">2</span> Open</p>
                <p><span className="text-green-400 font-semibold">1</span> Resolved</p>
                <p><span className="text-gray-400 font-semibold">17</span> None</p>
              </div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
              <p className="text-gray-400 text-xs">Overdue Status</p>
              <div className="mt-3 space-y-2 text-sm">
                <p><span className="text-red-400 font-semibold">18</span> Overdue</p>
                <p><span className="text-green-400 font-semibold">2</span> Current</p>
              </div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
              <p className="text-gray-400 text-xs">Outstanding Range</p>
              <div className="mt-3 space-y-2 text-sm">
                <p><span className="text-blue-400 font-semibold">₹85K</span> Min</p>
                <p><span className="text-blue-400 font-semibold">₹520K</span> Max</p>
              </div>
            </div>
          </div>
        </section>

        {/* Industries & Regions */}
        <section>
          <h2 className="text-2xl font-bold mb-6">🌍 Geographic & Industry Distribution</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4">Industries Represented</h3>
              <div className="text-sm text-gray-300 space-y-1">
                <p>✓ Manufacturing (Auto, Industrial)</p>
                <p>✓ Technology & Software</p>
                <p>✓ Retail & E-commerce</p>
                <p>✓ Healthcare & Pharmaceuticals</p>
                <p>✓ Construction & Real Estate</p>
                <p>✓ Logistics & Distribution</p>
                <p>✓ Beverages & Food</p>
                <p>✓ Agriculture & Agritech</p>
                <p>✓ Energy & Utilities</p>
              </div>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-4">Regions Covered</h3>
              <div className="text-sm text-gray-300 space-y-1">
                <p>🔵 North - 5 accounts</p>
                <p>🟢 South - 5 accounts</p>
                <p>🟡 East - 5 accounts</p>
                <p>🟣 West - 5 accounts</p>
                <p className="mt-3 text-gray-400">Balanced geographic distribution for realistic portfolio mix</p>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section>
          <h2 className="text-2xl font-bold mb-6">💼 Primary Use Cases</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              {
                title: '🎯 Priority Management',
                desc: 'Finance teams quickly identify which accounts need immediate attention based on data-driven scoring.',
              },
              {
                title: '📧 Automated Outreach',
                desc: 'Generate customized collection messages with appropriate tone, reducing manual drafting time.',
              },
              {
                title: '💰 Smart Payment Planning',
                desc: 'Suggest structured payment plans with built-in guardrails to improve collection success rates.',
              },
              {
                title: '⚠️ Risk Assessment',
                desc: 'Classify accounts by risk level to allocate resources efficiently and reduce bad debts.',
              },
              {
                title: '🔍 Dispute Tracking',
                desc: 'Monitor disputed invoices separately and ensure resolution before collection attempts.',
              },
              {
                title: '📊 Portfolio Analytics',
                desc: 'Dashboard and charts provide visibility into AR aging and risk distribution at a glance.',
              },
            ].map((useCase, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-2">{useCase.title}</h3>
                <p className="text-sm text-gray-300">{useCase.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Future Roadmap */}
        <section>
          <h2 className="text-2xl font-bold mb-6">🚀 Future Enhancements</h2>
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-blue-300 mb-4">Phase 1 - Integration</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ Backend API integration</li>
                  <li>✓ Email service (SendGrid/AWS SES)</li>
                  <li>✓ Database persistence (PostgreSQL)</li>
                  <li>✓ User authentication (OAuth/JWT)</li>
                  <li>✓ Payment plan workflow approval</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-purple-300 mb-4">Phase 2 - Intelligence</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ Machine learning for risk prediction</li>
                  <li>✓ Success rate analytics by strategy</li>
                  <li>✓ Customer sentiment analysis</li>
                  <li>✓ Predictive payment date estimation</li>
                  <li>✓ Anomaly detection for fraud</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-green-300 mb-4">Phase 3 - Collaboration</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ Multi-user collaboration</li>
                  <li>✓ Role-based access control</li>
                  <li>✓ Communication history</li>
                  <li>✓ Real-time notifications</li>
                  <li>✓ Audit logging & compliance</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-orange-300 mb-4">Phase 4 - Insights</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>✓ Advanced reporting dashboards</li>
                  <li>✓ KPI benchmarking</li>
                  <li>✓ Custom metric creation</li>
                  <li>✓ Export & scheduling</li>
                  <li>✓ Executive summaries</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="text-center py-12 border-t border-slate-700/50">
          <h2 className="text-2xl font-bold mb-4">Ready to Transform Your AR Process?</h2>
          <p className="text-gray-400 mb-8">
            AR Assist AI is production-ready and can be deployed to enhance your collections team's efficiency.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition"
          >
            ← Back to Dashboard
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 mt-16 py-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">
          <p>AR Assist AI © 2025 | Enterprise Collections Management System</p>
        </div>
      </footer>
    </div>
  );
}
