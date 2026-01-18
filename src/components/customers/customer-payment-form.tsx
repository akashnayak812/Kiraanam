'use client';

import { useActionState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createPaymentForCustomer } from '@/app/actions/payment';
import { CreditCard, Banknote, Smartphone, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';

interface CustomerPaymentFormProps {
    customerId: string;
    customerName: string;
    currentDebt: number;
}

export function CustomerPaymentForm({ customerId, customerName, currentDebt }: CustomerPaymentFormProps) {
    const [state, formAction, isPending] = useActionState(createPaymentForCustomer, undefined);
    const [selectedMethod, setSelectedMethod] = useState('CASH');
    const [amount, setAmount] = useState('');
    const router = useRouter();

    useEffect(() => {
        if (state?.success) {
            setTimeout(() => {
                router.push(`/dashboard/customers/${customerId}/history`);
            }, 1500);
        }
    }, [state?.success, customerId, router]);

    const paymentMethods = [
        { id: 'CASH', label: 'Cash', icon: Banknote, color: 'from-green-500 to-emerald-600' },
        { id: 'CARD', label: 'Card', icon: CreditCard, color: 'from-blue-500 to-indigo-600' },
        { id: 'UPI', label: 'UPI', icon: Smartphone, color: 'from-purple-500 to-violet-600' },
    ];

    const quickAmounts = [
        { label: '₹500', value: 500 },
        { label: '₹1,000', value: 1000 },
        { label: '₹2,000', value: 2000 },
        { label: 'Full', value: currentDebt },
    ];

    return (
        <form action={formAction} className="space-y-6">
            <input type="hidden" name="customerId" value={customerId} />
            <input type="hidden" name="method" value={selectedMethod} />

            {state?.success && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <div>
                        <p className="text-sm text-green-700 font-medium">{state.message}</p>
                        <p className="text-xs text-green-600">Redirecting to history...</p>
                    </div>
                </div>
            )}

            {state?.globalError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-sm text-red-600 text-center font-medium">{state.globalError}</p>
                </div>
            )}

            {/* Payment Method Selection */}
            <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-700">Payment Method</label>
                <div className="grid grid-cols-3 gap-3">
                    {paymentMethods.map((method) => {
                        const Icon = method.icon;
                        return (
                            <button
                                key={method.id}
                                type="button"
                                onClick={() => setSelectedMethod(method.id)}
                                className={`p-4 rounded-xl border-2 transition-all ${
                                    selectedMethod === method.id
                                        ? `border-indigo-500 bg-gradient-to-r ${method.color} text-white shadow-lg`
                                        : 'border-slate-200 bg-white hover:border-slate-300'
                                }`}
                            >
                                <Icon className={`h-6 w-6 mx-auto mb-2 ${selectedMethod === method.id ? 'text-white' : 'text-slate-500'}`} />
                                <span className={`text-sm font-semibold ${selectedMethod === method.id ? 'text-white' : 'text-slate-700'}`}>
                                    {method.label}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Amount */}
            <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-700" htmlFor="amount">Amount</label>
                <Input
                    id="amount"
                    name="amount"
                    type="number"
                    step="0.01"
                    min="1"
                    max={currentDebt}
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="h-14 text-2xl font-bold text-center bg-white border-slate-200"
                    required
                />
                {state?.errors?.amount && (
                    <p className="text-xs text-red-500">{state.errors.amount[0]}</p>
                )}
                
                {/* Quick Amount Buttons */}
                <div className="flex gap-2 flex-wrap">
                    {quickAmounts.map((qa) => (
                        <Button
                            key={qa.label}
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setAmount(qa.value.toString())}
                            className={`${Number(amount) === qa.value ? 'bg-indigo-50 border-indigo-300 text-indigo-700' : ''}`}
                        >
                            {qa.label}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Reference (Optional) */}
            <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700" htmlFor="reference">Reference (Optional)</label>
                <Input
                    id="reference"
                    name="reference"
                    placeholder="Transaction ID, receipt number, etc."
                    className="h-11 bg-white border-slate-200"
                />
            </div>

            {/* Submit */}
            <Button 
                type="submit" 
                className="w-full h-14 text-lg font-bold bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg"
                disabled={isPending || !amount}
            >
                {isPending ? 'Processing...' : `Record Payment of ₹${amount || '0'}`}
            </Button>
        </form>
    );
}
