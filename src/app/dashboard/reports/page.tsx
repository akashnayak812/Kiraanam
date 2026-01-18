import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, Users, Package } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { SalesChart } from '@/components/reports/sales-chart'
import { verifySession } from '@/lib/session'

export default async function ReportsPage() {
    const { userId } = await verifySession();
    const customerCount = await prisma.customer.count({ where: { userId } })
    const productCount = await prisma.product.count({ where: { userId } })
    const totalSales = await prisma.transaction.aggregate({
        where: { userId },
        _sum: { totalAmount: true }
    })

    // Fetch last 30 days transactions for chart
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const recentTransactions = await prisma.transaction.findMany({
        where: {
            userId,
            date: { gte: thirtyDaysAgo }
        },
        select: {
            date: true,
            totalAmount: true
        }
    })

    // Group by date
    const salesByDate: { [key: string]: number } = {}
    recentTransactions.forEach(tx => {
        const dateStr = tx.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        salesByDate[dateStr] = (salesByDate[dateStr] || 0) + tx.totalAmount
    })

    const chartData = Object.entries(salesByDate).map(([date, total]) => ({
        date,
        total
    })).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()) // basic sort, might be approximate due to format

    return (
        <div className="space-y-8 pb-8">
            <div>
                <h1 className="text-4xl font-bold tracking-tight gradient-text mb-2">Reports & Analytics</h1>
                <p className="text-slate-600">View detailed insights and performance metrics</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="glass-effect border-none shadow-lg card-hover">
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <CardTitle className="text-sm font-semibold text-slate-600">Total Revenue</CardTitle>
                        <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg">
                            <TrendingUp className="h-5 w-5 text-white" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">₹{totalSales._sum.totalAmount?.toFixed(2) || '0.00'}</div>
                        <p className="text-xs text-muted-foreground">Lifetime Sales</p>
                    </CardContent>
                </Card>

                <Card className="glass-effect border-none shadow-lg card-hover">
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <CardTitle className="text-sm font-semibold text-slate-600">Total Customers</CardTitle>
                        <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg">
                            <Users className="h-5 w-5 text-white" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{customerCount}</div>
                        <p className="text-sm text-slate-500">Active Profiles</p>
                    </CardContent>
                </Card>

                <Card className="glass-effect border-none shadow-lg card-hover">
                    <CardHeader className="flex flex-row items-center justify-between pb-3">
                        <CardTitle className="text-sm font-semibold text-slate-600">Total Products</CardTitle>
                        <div className="p-2 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg">
                            <Package className="h-5 w-5 text-white" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{productCount}</div>
                        <p className="text-sm text-slate-500">In Inventory</p>
                    </CardContent>
                </Card>
            </div>

            <SalesChart data={chartData} />
        </div>
    )
}
