export type RiskCategory = 'low' | 'medium' | 'high';
export type DisputeStatus = 'none' | 'open' | 'resolved';
export type ResponseStatus = 'not-contacted' | 'contacted' | 'promised' | 'pending';
export type Recommendation = 'send-reminder' | 'offer-plan' | 'escalate' | 'resolve-dispute';

export interface Invoice {
  customerId: string;
  customerName: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  invoiceAmount: number;
  outstandingAmount: number;
  daysPastDue: number;
  paymentHistoryScore: number; // 0-100
  averageDelayDays: number;
  previousLatePayments: number;
  riskCategory: RiskCategory;
  disputeStatus: DisputeStatus;
  disputeReason?: string;
  industry: string;
  region: string;
  creditLimit: number;
  currentUtilization: number; // 0-100 percentage
  lastPaymentDate: string;
  lastContactDate: string;
  responseStatus: ResponseStatus;
  accountOwner: string;
}

export interface PriorityScore {
  score: number; // 0-100
  reasoning: string[];
}

export interface PaymentPlan {
  isEligible: boolean;
  reason?: string;
  installments: Installment[];
  totalDuration: number; // in days
  validations: string[];
}

export interface Installment {
  number: number;
  amount: number;
  dueDate: string;
}

export interface OutreachMessage {
  subject: string;
  body: string;
  tone: 'friendly' | 'firm' | 'escalation';
}
