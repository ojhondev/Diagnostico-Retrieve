export interface LeadData {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  storeName: string;
  storeUrl: string;
  submittedAt: string;
  // Commercial inputs
  monthlyRevenue: number; // in R$
  monthlyTraffic: number; // visits
  averageTicket: number; // in R$
  currentConversionRate: number; // % (e.g. 1.2)
  monthlyPurchases?: number | null;
  isConversionEstimated: boolean;
  isTrafficEstimated: boolean;
  // Score results
  rcsScore: number;
  classification: string;
  efficiencyFactor: number; // FE (e.g. 0.52)
  // Financial loss projections
  potentialConversionRate: number;
  potentialRevenue: number;
  monthlyLoss: number;
  yearlyLoss: number;
  // Answers given
  answers: Record<string, number>; // questionId -> selected value (0 to 1)
}

export interface Question {
  id: string;
  pilarId: number;
  pilarName: string;
  text: string;
  weight: number;
  type: 'scale' | 'choice';
  questionText: string; // The user-friendly question
  options: {
    label: string;
    value: number; // proportion of the weight (0 to 1)
  }[];
}

export interface PilarScore {
  pilarId: number;
  name: string;
  maxScore: number;
  actualScore: number;
  percentage: number;
}

export interface ActionItem {
  id: string;
  title: string;
  pilarName: string;
  impactScore: number; // How much score they lost
  problem: string;
  solution: string;
}
