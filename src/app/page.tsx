'use client';

import { useState } from 'react';
import { demoOrders } from '@/lib/demo-data';
import { DemoOrder } from "@/app/types/demo";
import { AIInsights } from "@/lib/ai/types";
import './page.css';

export default function Page() {
    const [orders] = useState<DemoOrder[]>(demoOrders);
    const [analysisResult, setAnalysisResult] = useState<AIInsights | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState<string | null>(null);

    const analyze = async (pi?: string) => {
        if (!pi) return;

        setIsAnalyzing(pi);
        setAnalysisResult(null);

        try {
            const res = await fetch('/api/analyze-payment', {
                method: 'POST',
                body: JSON.stringify({ paymentIntentId: pi }),
            });

            if (!res.ok) throw new Error('server error');

            const data = await res.json();
            if (data.success) {
                setAnalysisResult(data.ai);
                setTimeout(() => {
                    document.getElementById('analysis-section')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        } catch (error) {
            console.error(error);
            alert('Error ');
        } finally {
            setIsAnalyzing(null);
        }
    };
    const getRiskColor = (risk: AIInsights['risk']) => {
        switch (risk) {
            case 'high': return 'danger';
            case 'medium': return 'warning text-dark';
            case 'low': return 'success';
            default: return 'secondary';
        }
    };

    return (
        <div className="container mt-4" style={{ padding: '20px' }}>
            <h2 className="mb-4">Orders (Management Panel)</h2>

            <div className="table-responsive shadow-sm rounded">
                <table className="table table-hover align-middle">
                    <thead className="table-dark">
                    <tr>
                        <th>Status</th>
                        <th>Order ID</th>
                        <th>Client</th>
                        <th>Total</th>
                        <th>Date</th>
                        <th className="text-end" style={{paddingRight:"50px"}}>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {orders.map(order => (
                        <tr key={order.id}>
                            <td>
                                    <span className={`badge bg-${
                                        order.status === 'completed' ? 'success' :
                                            order.status === 'pending' ? 'warning' : 'secondary'
                                    }`}>
                                        {order.status}
                                    </span>
                            </td>
                            <td><small className="text-muted">{order.id}</small></td>
                            <td><strong>{order.client.full_name}</strong></td>
                            <td>${order.total_price.toFixed(2)}</td>
                            <td>{new Date(order.date).toLocaleDateString()}</td>
                            <td className="text-end">
                                <button
                                    className="btn demo-btn-primary"
                                    disabled={isAnalyzing === order.stripe_payment_intent}
                                    onClick={() => analyze(order.stripe_payment_intent)}
                                >
                                    {isAnalyzing === order.stripe_payment_intent ? (
                                        <span className="spinner-border spinner-border-sm" role="status"></span>
                                    ) : 'AI Analysis ✨'}
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {analysisResult && (
                <div className="mt-4 p-4 border rounded shadow-lg bg-white animate-in">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h4 className="text-primary m-0">Analysis Result</h4>
                        <span className={`badge bg-${getRiskColor(analysisResult.risk)} p-2`}>
                            Risk: {analysisResult.risk.toUpperCase()}
                        </span>
                    </div>

                    <div className="row">
                        <div className="col-md-5">
                            <div className="mb-3">
                                <strong><i className="bi bi-info-circle"></i> Reason:</strong>
                                <p className="text-muted">{analysisResult.reason}</p>
                            </div>
                            <div className="mb-3">
                                <strong><i className="bi bi-lightning"></i> Suggested Action:</strong>
                                <div className="alert alert-info py-2 mt-1">
                                    {analysisResult.action}
                                </div>
                            </div>
                        </div>

                        <div className="col-md-7">
                            <strong><i className="bi bi-envelope"></i> Recovery Email:</strong>
                            <div className="mt-2 p-3 bg-dark text-light rounded shadow-inner"
                                 style={{ whiteSpace: 'pre-line', fontSize: '0.9rem', borderLeft: '4px solid #0d6efd' }}>
                                {analysisResult.email}
                            </div>
                            <button className="btn btn-success mt-3 w-100" onClick={() => alert('Sending...')}>
                                Send to Customer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}