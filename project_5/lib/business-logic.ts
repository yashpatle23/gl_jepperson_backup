import { Invoice, PriorityScore, RiskCategory, OutreachMessage, PaymentPlan, Recommendation, Installment } from './types';

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Calculate priority score for an invoice (0-100)
 * Factors: daysPastDue, outstandingAmount, paymentHistoryScore, disputeStatus, riskCategory
 */
export function calculatePriorityScore(invoice: Invoice): PriorityScore {
  const reasoning: string[] = [];
  let score = 0;

  // Days past due: max 40 points
  const daysWeight = Math.min(40, (invoice.daysPastDue / 150) * 40);
  score += daysWeight;
  if (invoice.daysPastDue > 90) {
    reasoning.push('Severely overdue (>90 days)');
  } else if (invoice.daysPastDue > 60) {
    reasoning.push('Highly overdue (60-90 days)');
  } else if (invoice.daysPastDue > 30) {
    reasoning.push('Moderately overdue (30-60 days)');
  }

  // Outstanding amount: max 25 points (normalize to 500k)
  const amountWeight = Math.min(25, (invoice.outstandingAmount / 500000) * 25);
  score += amountWeight;
  if (invoice.outstandingAmount > 300000) {
    reasoning.push('High outstanding amount (>3 lakh)');
  }

  // Payment history score (inverse): max 20 points
  const historyWeight = (100 - invoice.paymentHistoryScore) * 0.2;
  score += historyWeight;
  if (invoice.paymentHistoryScore < 40) {
    reasoning.push('Poor payment history');
  } else if (invoice.paymentHistoryScore < 60) {
    reasoning.push('Fair payment history');
  }

  // Previous late payments: max 10 points
  const latePaymentWeight = Math.min(10, invoice.previousLatePayments * 0.5);
  score += latePaymentWeight;
  if (invoice.previousLatePayments > 5) {
    reasoning.push('Multiple previous late payments');
  }

  // Dispute status: additional points
  if (invoice.disputeStatus === 'open') {
    score += 5;
    reasoning.push('Open dispute (escalation needed)');
  }

  // Risk category multiplier
  if (invoice.riskCategory === 'high') {
    score = Math.min(100, score * 1.15);
    reasoning.push('Classified as high-risk account');
  } else if (invoice.riskCategory === 'medium') {
    score = score * 1.05;
  }

  return {
    score: Math.min(100, Math.round(score)),
    reasoning: reasoning.length > 0 ? reasoning : ['Standard account profile'],
  };
}

/**
 * Classify risk category based on multiple factors
 */
export function classifyRisk(invoice: Invoice): RiskCategory {
  // High risk: >60 days past due OR poor payment history
  if (invoice.daysPastDue > 60 || invoice.paymentHistoryScore < 40) {
    return 'high';
  }

  // Medium risk: 30-60 days OR fair payment history
  if (invoice.daysPastDue >= 30 || invoice.paymentHistoryScore < 65) {
    return 'medium';
  }

  // Low risk
  return 'low';
}

/**
 * Generate outreach message based on risk level and invoice details
 */
export function generateOutreachMessage(invoice: Invoice): OutreachMessage {
  const amount = formatCurrency(invoice.outstandingAmount);
  const daysOverdue = invoice.daysPastDue;

  if (invoice.riskCategory === 'high') {
    return {
      subject: `URGENT: Payment Required - Invoice ${invoice.invoiceNumber}`,
      body: `Dear ${invoice.customerName},

We regret to inform you that your account is now significantly overdue.

Invoice: ${invoice.invoiceNumber}
Outstanding Amount: ${amount}
Days Overdue: ${daysOverdue}

Immediate action is required to settle this outstanding balance. Failure to remit payment within 48 hours may result in:
- Suspension of credit facilities
- Legal action
- Impact on your credit rating

Please contact our office immediately to arrange payment or discuss available options.

Best regards,
Collections Team`,
      tone: 'escalation',
    };
  }

  if (invoice.riskCategory === 'medium') {
    return {
      subject: `Payment Reminder - Invoice ${invoice.invoiceNumber} (${daysOverdue} days overdue)`,
      body: `Dear ${invoice.customerName},

We are writing to follow up on your outstanding invoice.

Invoice: ${invoice.invoiceNumber}
Outstanding Amount: ${amount}
Due Date: ${formatDate(invoice.dueDate)}
Days Overdue: ${daysOverdue}

We understand financial challenges may arise. We would like to work with you to resolve this matter. Please consider:
- Settling the full amount immediately, or
- Establishing a structured payment plan

Our team is ready to assist. Please contact us at your earliest convenience.

Best regards,
Accounts Receivable Team`,
      tone: 'firm',
    };
  }

  return {
    subject: `Friendly Reminder - Payment Due for Invoice ${invoice.invoiceNumber}`,
    body: `Dear ${invoice.customerName},

We hope this message finds you well. We wanted to send a friendly reminder about your upcoming payment.

Invoice: ${invoice.invoiceNumber}
Outstanding Amount: ${amount}
Due Date: ${formatDate(invoice.dueDate)}

If you have already processed this payment, please disregard this notice. Otherwise, we would appreciate settlement at your earliest convenience.

Thank you for your continued business!

Best regards,
Accounts Receivable Team`,
    tone: 'friendly',
  };
}

/**
 * Generate payment plan for eligible invoices
 * Rules:
 * - Max 30 days duration
 * - Max 2 installments
 * - No discount > 2%
 * - If dispute open → restrict
 * - If amount > 500k → escalate
 */
export function generatePaymentPlan(invoice: Invoice): PaymentPlan {
  const validations: string[] = [];

  // Check if dispute is open
  if (invoice.disputeStatus === 'open') {
    validations.push('❌ Open dispute - resolve before offering plan');
    return {
      isEligible: false,
      reason: 'Open dispute must be resolved first',
      installments: [],
      totalDuration: 0,
      validations,
    };
  }

  // Check if amount exceeds escalation threshold
  if (invoice.outstandingAmount > 500000) {
    validations.push('⚠️ Amount > 5 lakh - requires sales manager approval');
    return {
      isEligible: false,
      reason: 'Amount exceeds threshold - requires manual approval',
      installments: [],
      totalDuration: 0,
      validations,
    };
  }

  // High risk accounts: restrict to 2 installments, no discount
  const isHighRisk = invoice.riskCategory === 'high';
  const maxInstallments = isHighRisk ? 2 : 2;
  const duration = isHighRisk ? 20 : 30;

  const installments: Installment[] = [];
  const amountPerInstallment = invoice.outstandingAmount / maxInstallments;

  const today = new Date();
  for (let i = 0; i < maxInstallments; i++) {
    const dueDate = new Date(today);
    dueDate.setDate(dueDate.getDate() + (i + 1) * (duration / maxInstallments));

    installments.push({
      number: i + 1,
      amount: Math.round(amountPerInstallment * 100) / 100,
      dueDate: formatDate(dueDate.toISOString().split('T')[0]),
    });
  }

  if (isHighRisk) {
    validations.push('⚠️ High-risk account - no discount offered');
  } else {
    validations.push('✓ Standard plan - early payment discount eligible');
  }

  validations.push(`✓ ${maxInstallments} installments over ${duration} days`);
  validations.push(`✓ No interest charges`);

  return {
    isEligible: true,
    installments,
    totalDuration: duration,
    validations,
  };
}

/**
 * Generate recommendation based on invoice state
 */
export function getRecommendation(invoice: Invoice): Recommendation {
  // Resolve dispute first
  if (invoice.disputeStatus === 'open') {
    return 'resolve-dispute';
  }

  // High risk with no contact → escalate
  if (invoice.riskCategory === 'high' && invoice.responseStatus === 'not-contacted') {
    return 'escalate';
  }

  // Medium risk → offer payment plan
  if (invoice.riskCategory === 'medium' && invoice.outstandingAmount <= 500000) {
    return 'offer-plan';
  }

  // Low risk or already in contact → send reminder
  if (invoice.daysPastDue < 30) {
    return 'send-reminder';
  }

  // Default to escalation for overdue
  return 'escalate';
}

/**
 * Utility: Format currency
 */
export function formatCurrency(amount: number): string {
  const roundedAmount = Math.round(amount);
  return `₹${formatIndianNumber(roundedAmount)}`;
}

/**
 * Utility: Deterministic Indian number formatting (1,23,456)
 */
export function formatIndianNumber(value: number): string {
  const isNegative = value < 0;
  const absolute = Math.abs(Math.trunc(value));
  const num = absolute.toString();

  if (num.length <= 3) {
    return `${isNegative ? '-' : ''}${num}`;
  }

  const lastThree = num.slice(-3);
  const rest = num.slice(0, -3);
  const restWithCommas = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');

  return `${isNegative ? '-' : ''}${restWithCommas},${lastThree}`;
}

/**
 * Utility: Deterministic compact INR format (e.g. ₹42.3L, ₹3.2Cr)
 */
export function formatCompactINR(amount: number): string {
  const absolute = Math.abs(amount);

  if (absolute >= 10000000) {
    return `₹${(amount / 10000000).toFixed(1)}Cr`;
  }

  if (absolute >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }

  if (absolute >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }

  return `₹${Math.round(amount)}`;
}

/**
 * Utility: Format date
 */
export function formatDate(dateString: string): string {
  const normalized = dateString.includes('T') ? dateString.split('T')[0] : dateString;
  const [yearRaw, monthRaw, dayRaw] = normalized.split('-');

  const year = Number(yearRaw);
  const month = Number(monthRaw);
  const day = Number(dayRaw);

  if (!year || !month || !day || month < 1 || month > 12) {
    return dateString;
  }

  const dayPadded = String(day).padStart(2, '0');
  return `${dayPadded} ${MONTHS_SHORT[month - 1]} ${year}`;
}

/**
 * Calculate KPIs for dashboard
 */
export function calculateKPIs(invoices: Invoice[]) {
  const totalOutstanding = invoices.reduce((sum, inv) => sum + inv.outstandingAmount, 0);
  const overdueInvoices = invoices.filter((inv) => inv.daysPastDue > 0).length;
  const highRiskAccounts = invoices.filter((inv) => inv.riskCategory === 'high').length;
  const openDisputes = invoices.filter((inv) => inv.disputeStatus === 'open').length;

  return {
    totalOutstanding,
    overdueInvoices,
    highRiskAccounts,
    openDisputes,
  };
}

/**
 * Prepare aging bucket data for charts
 */
export function getAgingBuckets(invoices: Invoice[]) {
  const buckets = {
    '0-30 days': 0,
    '31-60 days': 0,
    '61-90 days': 0,
    '90+ days': 0,
  };

  invoices.forEach((inv) => {
    if (inv.daysPastDue === 0) return;
    if (inv.daysPastDue <= 30) buckets['0-30 days']++;
    else if (inv.daysPastDue <= 60) buckets['31-60 days']++;
    else if (inv.daysPastDue <= 90) buckets['61-90 days']++;
    else buckets['90+ days']++;
  });

  return Object.entries(buckets).map(([name, value]) => ({
    name,
    value,
    amount: invoices
      .filter((inv) => {
        if (inv.daysPastDue === 0) return false;
        if (name === '0-30 days') return inv.daysPastDue <= 30;
        if (name === '31-60 days') return inv.daysPastDue > 30 && inv.daysPastDue <= 60;
        if (name === '61-90 days') return inv.daysPastDue > 60 && inv.daysPastDue <= 90;
        return inv.daysPastDue > 90;
      })
      .reduce((sum, inv) => sum + inv.outstandingAmount, 0),
  }));
}

/**
 * Get risk distribution for charts
 */
export function getRiskDistribution(invoices: Invoice[]) {
  const distribution = {
    Low: { count: 0, amount: 0 },
    Medium: { count: 0, amount: 0 },
    High: { count: 0, amount: 0 },
  };

  invoices.forEach((inv) => {
    const risk = inv.riskCategory.charAt(0).toUpperCase() + inv.riskCategory.slice(1);
    distribution[risk as keyof typeof distribution].count++;
    distribution[risk as keyof typeof distribution].amount += inv.outstandingAmount;
  });

  return Object.entries(distribution).map(([name, data]) => ({
    name,
    value: data.count,
    amount: data.amount,
  }));
}
