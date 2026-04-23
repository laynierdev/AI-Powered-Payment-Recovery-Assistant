
// lib/ai/gemini.ts
import { GoogleGenerativeAI } from '@google/generative-ai';
import { buildPrompt } from './prompt';
import {AIInsights, StripePaymentAnalysisInput} from './types';

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY!);

if (!genAI){
    throw new Error("GOOGLE_GENERATIVE_AI_API_KEY not found")
}

export async function runGemini(payment: StripePaymentAnalysisInput): Promise<AIInsights> {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = buildPrompt(payment);

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    const clean = text.replace(/```json|```/g, '').trim();

    return JSON.parse(clean);
}