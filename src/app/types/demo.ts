// types/demo.ts

export type PaymentStatus =
    | 'pending'
    | 'succeeded'
    | 'failed'
    | 'refunded';

export type OrderStatus =
    | 'pending'
    | 'completed'
    | 'cancelled';

export interface DemoClient {
    id: number;
    full_name: string;
    email: string;
}

export interface DemoProfessional {
    id: number;
    full_name: string;
}

export interface DemoPayment {
    id: number;
    order_id: string;
    client: DemoClient;
    professional: DemoProfessional;

    amount: number; // simplified (no Decimal)
    currency: string;

    status: PaymentStatus;

    stripe_payment_intent?: string;
    payment_method?: string;

    created_at: string; // ISO string (simpler)
}

export interface DemoOrder {
    id: string;
    client: DemoClient;
    professional: DemoProfessional;

    description: string;
    total_price: number;

    date: string;
    status: OrderStatus;

    stripe_payment_intent?: string;
    payment_method?: string;

    payments: DemoPayment[];
}