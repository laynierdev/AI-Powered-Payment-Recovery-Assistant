# 🚀 AI-Powered Payment Recovery Assistant

An intelligent decision-support system designed to minimize revenue leakage. This POC analyzes failed Stripe transactions in real-time, diagnoses technical or financial root causes using Generative AI, and drafts personalized recovery communications.

## 🧠 The Problem
Failed payments often result in churn because businesses fail to provide timely, specific, and empathetic guidance to customers. Manual intervention is slow and inconsistent.

## 🛠️ The Solution
This assistant bridges the gap between raw transaction errors and customer success by:
1. **Intercepting** failed Stripe Payment Intents.
2. **Analyzing** failure metadata with Google Gemini 2.5 Flash.
3. **Categorizing** risk and suggesting immediate recovery actions.
4. **Drafting** context-aware emails to re-engage the customer.

## 🏗️ Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Runtime:** Node.js
- **Payment Gateway:** Stripe API
- **AI Engine:** Google Generative AI (Gemini 2.5 Flash)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Custom CSS + Bootstrap-ready components

## 🚦 Key Features
- **Heuristic-AI Diagnosis:** Translates cryptic error codes (e.g., `insufficient_funds`, `card_velocity_exceeded`) into plain language.
- **Dynamic Risk Assessment:** Flags transactions as Low, Medium, or High risk based on failure history and intent data.
- **Smart Communication:** One-click email drafting tailored to the specific reason for failure.
- **Resilient Backend:** Implemented with lazy-initialization and robust error handling for external API spikes (503/404 handling).

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+
- A Stripe Secret Key (Test mode recommended)
- A Google AI (Gemini) API Key

### 2. Environment Setup
Create a `.env.local` file in the root directory:
```env
STRIPE_SK_KEY=sk_test_your_key_here
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_key_here