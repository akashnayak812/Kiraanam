import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CreditCard, Calendar, User } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { RecordPaymentDialog } from '@/components/payments/record-payment-dialog'
import { verifySession } from '@/lib/session'

export default async function PaymentsPage() {
    const { userId } = await verifySession();
    const payments = await prisma.payment.findMany({
        where: {
            customer: { userId }
        },
        take: 20,
        orderBy: { date: 'desc' },
        include: { customer: true }
    })

    const customers = await prisma.customer.findMany({
        where: { userId },
        select: { id: true, name: true, currentDebt: true },
        orderBy: { name: 'asc' }
    })

    return (
        <div className="space-y-8 pb-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight gradient-text mb-2">Payments</h1>
                    <p className="text-slate-600">Track and manage all payment transactions</p>
                </div>
                <RecordPaymentDialog customers={customers} />
            </div>

            <div className="grid gap-4">
                {payments.length === 0 && (
                    <Card className="glass-effect border-none shadow-lg">
                        <CardContent className="text-slate-600 py-12 text-center">
                            <CreditCard className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                            <p className="text-lg font-semibold">No payments recorded yet.</p>
                        </CardContent>
                    </Card>
                )}

                {payments.map((payment: any) => (
                    <Card key={payment.id} className="glass-effect border-none shadow-lg card-hover">
                        <CardContent className="p-6 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl">
                                    <CreditCard className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <div className="font-bold text-slate-900 text-lg">₹{payment.amount} <span className="text-sm font-normal text-slate-500">via {payment.method}</span></div>
                                    <div className="text-sm text-slate-600 flex items-center gap-3 mt-1">
                                        <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {payment.date.toLocaleDateString()}</span>
                                        <span className="flex items-center gap-1"><User className="h-4 w-4" /> {payment.customer.name}</span>
                                        {payment.reference && <span className="text-slate-400">- {payment.reference}</span>}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
