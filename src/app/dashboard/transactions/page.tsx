import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, ShoppingCart, Calendar, User } from 'lucide-react'
import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { verifySession } from '@/lib/session'

export default async function TransactionsPage() {
    const { userId } = await verifySession();
    const transactions = await prisma.transaction.findMany({
        where: { userId },
        take: 20,
        orderBy: { date: 'desc' },
        include: { customer: true, items: true }
    })

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-white">Transactions</h1>
                <Link href="/dashboard/transactions/new">
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                        <Plus className="mr-2 h-4 w-4" /> New Sale
                    </Button>
                </Link>
            </div>

            <div className="grid gap-4">
                {transactions.length === 0 && (
                    <Card className="border-white/10 glass-panel bg-slate-900/40">
                        <CardContent className="text-muted-foreground py-8 text-center">
                            No transactions recorded yet. Start a new sale to see data here.
                        </CardContent>
                    </Card>
                )}

                {transactions.map((tx: any) => (
                    <Card key={tx.id} className="border-white/10 glass-panel bg-slate-900/40">
                        <CardContent className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-2 bg-violet-500/20 rounded-full">
                                    <ShoppingCart className="h-5 w-5 text-violet-400" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-white">₹{tx.totalAmount}</span>
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${tx.status === 'PAID' ? 'bg-green-500/20 text-green-400' :
                                            tx.status === 'PARTIAL' ? 'bg-yellow-500/20 text-yellow-400' :
                                                'bg-red-500/20 text-red-400'
                                            }`}>
                                            {tx.status}
                                        </span>
                                    </div>
                                    <div className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                                        <Calendar className="h-3 w-3" /> {tx.date.toLocaleDateString()}
                                        <User className="h-3 w-3 ml-2" /> {tx.customer.name}
                                    </div>
                                </div>
                            </div>
                            <div className="text-right text-xs text-muted-foreground">
                                {tx.items.length} Items<br />
                                Due: <span className="text-red-300">₹{tx.amountDue}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
