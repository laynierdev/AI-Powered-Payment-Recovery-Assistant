import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { runGemini } from '@/lib/ai/gemini';

export async function POST(req: NextRequest) {


    try {
        if (!process.env.STRIPE_SK_KEY) {
            throw new Error("STRIPE_SK_KEY missing");
        }

        const stripe = new Stripe(process.env.STRIPE_SK_KEY);
        const { paymentIntentId } = await req.json();

        if (!paymentIntentId) {
            return NextResponse.json({ error: 'Missing paymentIntentId' }, { status: 400 });
        }

        const pi = await stripe.paymentIntents.retrieve(paymentIntentId);

        const paymentData = {
            status: pi.status,
            amount: pi.amount / 100,
            currency: pi.currency,
            error: pi.last_payment_error?.message || 'unknown',
            methods: pi.payment_method_types.join(', '),
        };

        const ai = await runGemini(paymentData);

        return NextResponse.json({
            success: true,
            stripe: paymentData,
            ai,
        });

    } catch (err: unknown) {

        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';

        return NextResponse.json(
            { error: errorMessage },
            { status: 500 }
        );
    }
}