// lib/demo-data.ts


import {DemoOrder} from "@/app/types/demo";

export const demoOrders: DemoOrder[] = [
    {
        id: 'ORD-1001',
        description: 'Hair dress',
        total_price: 45,
        date: new Date().toISOString(),
        status: 'pending',
        stripe_payment_intent: 'pi_3TPFGDHrfoGxD6s808gY95s1',

        client: {
            id: 1,
            full_name: 'John Doe',
            email: 'john@example.com',
        },

        professional: {
            id: 10,
            full_name: 'Carlos Barber',
        },

        payments: [
            {
                id: 1,
                order_id: 'ORD-1001',
                amount: 45,
                currency: 'usd',
                status: 'failed',
                stripe_payment_intent: 'pi_3TPFGDHrfoGxD6s808gY95s1',
                payment_method: 'card',
                created_at: new Date().toISOString(),

                client: {
                    id: 1,
                    full_name: 'John Doe',
                    email: 'john@example.com',
                },

                professional: {
                    id: 10,
                    full_name: 'Carlos Barber',
                },
            },
        ],
    },

    {
        id: 'ORD-1002',
        description: 'Massage Therapy',
        total_price: 80,
        date: new Date().toISOString(),
        status: 'completed',
        stripe_payment_intent: 'pi_3TOjknHrfoGxD6s81C1xAGJV',

        client: {
            id: 2,
            full_name: 'Jane Smith',
            email: 'jane@example.com',
        },

        professional: {
            id: 11,
            full_name: 'Ana Therapist',
        },

        payments: [
            {
                id: 2,
                order_id: 'ORD-1002',
                amount: 80,
                currency: 'usd',
                status: 'failed',
                stripe_payment_intent: 'pi_3TOjknHrfoGxD6s81C1xAGJV',
                payment_method: 'card',
                created_at: new Date().toISOString(),

                client: {
                    id: 2,
                    full_name: 'Jane Smith',
                    email: 'jane@example.com',
                },

                professional: {
                    id: 11,
                    full_name: 'Ana Therapist',
                },
            },
        ],
    },
    {
        id: 'ORD-1003',
        description: 'Massage Therapy',
        total_price: 80,
        date: new Date().toISOString(),
        status: 'pending',
        stripe_payment_intent: 'pi_3TPFNCHrfoGxD6s81MLYPWOu',

        client: {
            id: 2,
            full_name: 'Jane Smith',
            email: 'jane@example.com',
        },

        professional: {
            id: 11,
            full_name: 'Ana Therapist',
        },

        payments: [
            {
                id: 2,
                order_id: 'ORD-1003',
                amount: 80,
                currency: 'usd',
                status: 'failed',
                stripe_payment_intent: 'pi_3TPFNCHrfoGxD6s81MLYPWOu',
                payment_method: 'card',
                created_at: new Date().toISOString(),

                client: {
                    id: 2,
                    full_name: 'Jane Smith',
                    email: 'jane@example.com',
                },

                professional: {
                    id: 11,
                    full_name: 'Ana Therapist',
                },
            },
        ],
    },
    {
        id: 'ORD-1004',
        description: 'Haircut',
        total_price: 80,
        date: new Date().toISOString(),
        status: 'pending',
        stripe_payment_intent: 'pi_3TPFQ3HrfoGxD6s80cHLpwnZ',

        client: {
            id: 2,
            full_name: 'Jane Smith',
            email: 'jane@example.com',
        },

        professional: {
            id: 11,
            full_name: 'Jane Olsen',
        },

        payments: [
            {
                id: 2,
                order_id: 'ORD-1004',
                amount: 280,
                currency: 'usd',
                status: 'failed',
                stripe_payment_intent: 'pi_3TPFQ3HrfoGxD6s80cHLpwnZ',
                payment_method: 'card',
                created_at: new Date().toISOString(),

                client: {
                    id: 2,
                    full_name: 'Jane Smith',
                    email: 'jane@example.com',
                },

                professional: {
                    id: 11,
                    full_name: 'Ana Therapist',
                },
            },
        ],
    },
    {
        id: 'ORD-1005',
        description: 'Massage for face',
        total_price: 90,
        date: new Date().toISOString(),
        status: 'completed',
        stripe_payment_intent: 'pi_3TPFTKHrfoGxD6s806hHz8ww',

        client: {
            id: 2,
            full_name: 'Jane Smith',
            email: 'jane@example.com',
        },

        professional: {
            id: 11,
            full_name: 'Ana Therapist',
        },

        payments: [
            {
                id: 2,
                order_id: 'ORD-1005',
                amount: 80,
                currency: 'usd',
                status: 'succeeded',
                stripe_payment_intent: 'pi_3TPFTKHrfoGxD6s806hHz8ww',
                payment_method: 'card',
                created_at: new Date().toISOString(),

                client: {
                    id: 2,
                    full_name: 'Jane Smith',
                    email: 'jane@example.com',
                },

                professional: {
                    id: 11,
                    full_name: 'Ana Therapist',
                },
            },
        ],
    },
];