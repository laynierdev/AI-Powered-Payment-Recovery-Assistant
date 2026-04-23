export type AIInsights = {
    reason: string;
    risk: 'low' | 'medium' | 'high';
    action: string;
    email: string;
};

export interface StripePaymentAnalysisInput {
    status: string;
    amount: number;
    currency: string;
    error: string;
    methods: string;
}