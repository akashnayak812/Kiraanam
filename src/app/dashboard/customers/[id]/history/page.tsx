import { prisma } from '@/lib/prisma';
import { verifySession } from '@/lib/session';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, CreditCard, ShoppingCart, TrendingDown, TrendingUp, User } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function CustomerHistoryPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { userId } = await verifySession();
    const { id } = await params;

    // Fetch customer with all related data
    const customer = await prisma.customer.findFirst({
        where: { id, userId },
        include: {
            transactions: {
                orderBy: { date: 'desc' },
                include: {
                    items: {
                        include: { product: true }
                    }
                }
            },
            payments: {
                orderBy: { date: 'desc' }
            },
            debtHistory: {
                orderBy: { date: 'desc' },
                take: 20
            }
        }
    });

    if (!customer) {
        notFound();
    }

    // Combine transactions and payments into a timeline
    const timeline = [
        ...customer.transactions.map(t => ({
            type: 'transaction' as const,
            id: t.id,
            date: t.date,
            amount: t.totalAmount,
            amountPaid: t.amountPaid,
            status: t.status,
            items: t.items
        })),
        ...customer.payments.map(p => ({
            type: 'payment' as const,
            id: p.id,
            date: p.date,
            amount: p.amount,
            method: p.method,
            reference: p.reference
        }))
    ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const totalPurchases = customer.transactions.reduce((sum, t) => sum + t.totalAmount, 0);
    const totalPayments = customer.payments.reduce((sum, p) => sum + p.amount, 0);

    return (
        <div className="space-y-8 pb-8">
            {/* Header */}
            <div className="flex items-start gap-4">
                <Button variant="ghost" size="icon" className="mt-1" asChild>
                    <Link href="/dashboard/customers">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                </Button>
                <div className="flex-1">
                    <h1 className="text-4xl font-bold tracking-tight gradient-text mb-2">{customer.name}</h1>
                    <p className="text-slate-600">Customer transaction history and payment records</p>
                </div>
                <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6" asChild>
                    <Link href={`/dashboard/customers/${id}/pay`}>
                        <CreditCard className="mr-2 h-4 w-4" /> Record Payment
                    </Link>
                </Button>
            </div>

            {/* Customer Info Cards */}
            <div className="grid gap-6 md:grid-cols-4">
                <Card className="glass-effect border-none shadow-lg">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl">
                                <User className="h-6 w-6 text-indigo-600" />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Contact</p>
                                <p className="font-semibold text-slate-800">{customer.contactNumber || 'N/A'}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-effect border-none shadow-lg">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl">
                                <ShoppingCart className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Total Purchases</p>
                                <p className="font-semibold text-slate-800">₹{totalPurchases.toLocaleString('en-IN')}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-effect border-none shadow-lg">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-3">
                            <div className="p-3 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl">
                                <TrendingUp className="h-6 w-6 text-green-600" />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Total Paid</p>
                                <p className="font-semibold text-slate-800">₹{totalPayments.toLocaleString('en-IN')}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className={`glass-effect border-none shadow-lg ${customer.currentDebt > 0 ? 'ring-2 ring-red-200' : ''}`}>
                    <CardContent className="p-6">
                        <div className="flex items-center gap-3">
                            <div className={`p-3 rounded-xl ${customer.currentDebt > 0 ? 'bg-gradient-to-br from-red-100 to-rose-100' : 'bg-gradient-to-br from-green-100 to-emerald-100'}`}>
                                <TrendingDown className={`h-6 w-6 ${customer.currentDebt > 0 ? 'text-red-600' : 'text-green-600'}`} />
                            </div>
                            <div>
                                <p className="text-sm text-slate-500">Current Debt</p>
                                <p className={`font-bold text-xl ${customer.currentDebt > 0 ? 'text-red-600' : 'text-green-600'}`}>
                                    ₹{customer.currentDebt.toLocaleString('en-IN')}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Timeline */}
            <Card className="glass-effect border-none shadow-lg">
                <CardHeader>
                    <CardTitle className="text-xl font-bold text-slate-800">Transaction History</CardTitle>
                </CardHeader>
                <CardContent>
                    {timeline.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-5xl mb-4">📋</div>
                            <p className="text-lg font-semibold text-slate-700">No transactions yet</p>
                            <p className="text-slate-500">This customer hasn't made any purchases.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {timeline.map((item) => (
                                <div key={`${item.type}-${item.id}`} className={`p-4 rounded-xl border ${
                                    item.type === 'payment' 
                                        ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-200' 
                                        : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200'
                                }`}>
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-3">
                                            <div className={`p-2 rounded-lg ${
                                                item.type === 'payment' 
                                                    ? 'bg-green-100' 
                                                    : 'bg-blue-100'
                                            }`}>
                                                {item.type === 'payment' 
                                                    ? <CreditCard className="h-5 w-5 text-green-600" />
                                                    : <ShoppingCart className="h-5 w-5 text-blue-600" />
                                                }
                                            </div>
                                            <div>
                                                <p className="font-semibold text-slate-800">
                                                    {item.type === 'payment' ? 'Payment Received' : 'Purchase'}
                                                </p>
                                                <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                                                    <Calendar className="h-4 w-4" />
                                                    {new Date(item.date).toLocaleDateString('en-IN', {
                                                        day: 'numeric',
                                                        month: 'short',
                                                        year: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </div>
                                                {item.type === 'payment' && item.method && (
                                                    <p className="text-sm text-slate-500 mt-1">
                                                        via {item.method} {item.reference && `• Ref: ${item.reference}`}
                                                    </p>
                                                )}
                                                {item.type === 'transaction' && item.items && (
                                                    <div className="mt-2 text-sm text-slate-600">
                                                        {item.items.slice(0, 3).map((itm: any) => (
                                                            <p key={itm.id}>{itm.quantity}x {itm.product.name}</p>
                                                        ))}
                                                        {item.items.length > 3 && (
                                                            <p className="text-slate-400">+{item.items.length - 3} more items</p>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className={`font-bold text-lg ${
                                                item.type === 'payment' ? 'text-green-600' : 'text-blue-600'
                                            }`}>
                                                {item.type === 'payment' ? '+' : ''}₹{item.amount.toLocaleString('en-IN')}
                                            </p>
                                            {item.type === 'transaction' && (
                                                <span className={`text-xs px-2 py-1 rounded-full ${
                                                    item.status === 'PAID' ? 'bg-green-100 text-green-700' :
                                                    item.status === 'PARTIAL' ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-red-100 text-red-700'
                                                }`}>
                                                    {item.status}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
