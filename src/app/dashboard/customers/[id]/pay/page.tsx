import { prisma } from '@/lib/prisma';
import { verifySession } from '@/lib/session';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, User, AlertTriangle } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CustomerPaymentForm } from '@/components/customers/customer-payment-form';

export default async function CustomerPayPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { userId } = await verifySession();
    const { id } = await params;

    // Fetch customer
    const customer = await prisma.customer.findFirst({
        where: { id, userId },
        select: {
            id: true,
            name: true,
            contactNumber: true,
            currentDebt: true,
            creditLimit: true
        }
    });

    if (!customer) {
        notFound();
    }

    return (
        <div className="space-y-8 pb-8 max-w-2xl mx-auto">
            {/* Header */}
            <div className="flex items-start gap-4">
                <Button variant="ghost" size="icon" className="mt-1" asChild>
                    <Link href="/dashboard/customers">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-4xl font-bold tracking-tight gradient-text mb-2">Record Payment</h1>
                    <p className="text-slate-600">Record a payment for {customer.name}</p>
                </div>
            </div>

            {/* Customer Summary */}
            <Card className={`glass-effect border-none shadow-lg ${customer.currentDebt > 0 ? 'ring-2 ring-red-200' : 'ring-2 ring-green-200'}`}>
                <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className={`p-4 rounded-xl ${customer.currentDebt > 0 ? 'bg-gradient-to-br from-red-100 to-rose-100' : 'bg-gradient-to-br from-green-100 to-emerald-100'}`}>
                                <User className={`h-8 w-8 ${customer.currentDebt > 0 ? 'text-red-600' : 'text-green-600'}`} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">{customer.name}</h2>
                                <p className="text-slate-500">{customer.contactNumber || 'No contact number'}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-slate-500">Outstanding Balance</p>
                            <p className={`text-3xl font-bold ${customer.currentDebt > 0 ? 'text-red-600' : 'text-green-600'}`}>
                                ₹{customer.currentDebt.toLocaleString('en-IN')}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {customer.currentDebt <= 0 ? (
                <Card className="glass-effect border-none shadow-lg">
                    <CardContent className="p-8 text-center">
                        <div className="text-5xl mb-4">🎉</div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">No Outstanding Balance</h3>
                        <p className="text-slate-600 mb-4">This customer has no pending payments.</p>
                        <Button asChild variant="outline">
                            <Link href={`/dashboard/customers/${id}/history`}>View History</Link>
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <Card className="glass-effect border-none shadow-lg">
                    <CardHeader>
                        <CardTitle className="text-xl font-bold text-slate-800 flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5 text-amber-500" />
                            Payment Details
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CustomerPaymentForm 
                            customerId={customer.id} 
                            customerName={customer.name}
                            currentDebt={customer.currentDebt}
                        />
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
