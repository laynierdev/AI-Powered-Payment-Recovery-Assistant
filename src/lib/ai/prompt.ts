// lib/ai/prompt.ts

export function buildPrompt(payment: any) {
    return `
You are a payment recovery assistant.

Analyze this Stripe payment:

Status: ${payment.status}
Amount: ${payment.amount}
Currency: ${payment.currency}
Error: ${payment.error}
Payment methods: ${payment.methods}

Tasks:
1. Identify the most likely reason for failure
2. Assign risk level (low, medium, high)
3. Suggest best recovery action
4. Generate a short, friendly email to the customer

Respond ONLY in JSON format:

{
  "reason": "",
  "risk": "low | medium | high",
  "action": "",
  "email": ""
}
`;
}