import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, DollarSign, TrendingUp, AlertTriangle, ShoppingCart, Package, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { verifySession } from '@/lib/session';

export default async function DashboardPage() {
    const { userId } = await verifySession();
    
    // Fetch real data for this user
    const [customers, products, transactions, totalDebt] = await Promise.all([
        prisma.customer.count({ where: { userId } }),
        prisma.product.count({ where: { userId } }),
        prisma.transaction.findMany({
            where: { userId },
            include: { customer: true },
            orderBy: { date: 'desc' },
            take: 5
        }),
        prisma.customer.aggregate({
            where: { userId },
            _sum: { currentDebt: true }
        })
    ]);

    const totalRevenue = await prisma.transaction.aggregate({
        where: { userId, status: { in: ['PAID', 'PARTIAL'] } },
        _sum: { amountPaid: true }
    });

    const salesToday = await prisma.transaction.count({
        where: {
            userId,
            date: {
                gte: new Date(new Date().setHours(0, 0, 0, 0))
            }
        }
    });
    return (
        <div className="space-y-8 pb-8">
            {/* Header Section */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight gradient-text mb-2">Dashboard</h1>
                    <p className="text-slate-600">Welcome back! Here's what's happening with your store today.</p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-slate-500">Last updated</p>
                    <p className="text-sm font-semibold text-slate-700">{new Date().toLocaleDateString('en-IN', { 
                        day: 'numeric', 
                        month: 'long', 
                        year: 'numeric' 
                    })}</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card className="glass-effect card-hover border-none shadow-lg fade-in-up">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-semibold text-slate-600">Total Revenue</CardTitle>
                        <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg">
                            <DollarSign className="h-5 w-5 text-white" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">₹{totalRevenue._sum.amountPaid?.toLocaleString('en-IN') || '0.00'}</div>
                        <div className="flex items-center mt-2 text-sm">
                            <ArrowUpRight className="h-4 w-4 text-green-600 mr-1" />
                            <span className="text-green-600 font-semibold">Track revenue</span>
                            <span className="text-slate-500 ml-1">across all sales</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-effect card-hover border-none shadow-lg fade-in-up" style={{animationDelay: '0.1s'}}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-semibold text-slate-600">Outstanding Debt</CardTitle>
                        <div className="p-2 bg-gradient-to-br from-red-500 to-rose-600 rounded-lg">
                            <AlertTriangle className="h-5 w-5 text-white" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">₹{totalDebt._sum.currentDebt?.toLocaleString('en-IN') || '0.00'}</div>
                        <div className="flex items-center mt-2 text-sm">
                            <AlertTriangle className="h-4 w-4 text-red-600 mr-1" />
                            <span className="text-red-600 font-semibold">Collect payments</span>
                            <span className="text-slate-500 ml-1">to reduce debt</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-effect card-hover border-none shadow-lg fade-in-up" style={{animationDelay: '0.2s'}}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-semibold text-slate-600">Active Customers</CardTitle>
                        <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg">
                            <Users className="h-5 w-5 text-white" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{customers}</div>
                        <div className="flex items-center mt-2 text-sm">
                            <Users className="h-4 w-4 text-blue-600 mr-1" />
                            <span className="text-blue-600 font-semibold">Total customers</span>
                            <span className="text-slate-500 ml-1">in your store</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-effect card-hover border-none shadow-lg fade-in-up" style={{animationDelay: '0.3s'}}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-semibold text-slate-600">Sales Today</CardTitle>
                        <div className="p-2 bg-gradient-to-br from-purple-500 to-violet-600 rounded-lg">
                            <TrendingUp className="h-5 w-5 text-white" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-slate-900">{salesToday}</div>
                        <div className="flex items-center mt-2 text-sm">
                            <ShoppingCart className="h-4 w-4 text-purple-600 mr-1" />
                            <span className="text-purple-600 font-semibold">Transactions</span>
                            <span className="text-slate-500 ml-1">completed today</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Main Content Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                {/* Sales Overview Chart */}
                <Card className="col-span-4 glass-effect border-none shadow-lg">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-xl font-bold text-slate-800">Sales Overview</CardTitle>
                                <p className="text-sm text-slate-500 mt-1">Monthly revenue trends and performance</p>
                            </div>
                            <Activity className="h-6 w-6 text-indigo-500" />
                        </div>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[280px] flex items-center justify-center">
                            <div className="text-center">
                                <Package className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                                <p className="text-slate-500 font-medium">Sales Chart</p>
                                <p className="text-sm text-slate-400 mt-1">Connect your data to view analytics</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Sales */}
                <Card className="col-span-3 glass-effect border-none shadow-lg">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-xl font-bold text-slate-800">Recent Sales</CardTitle>
                                <p className="text-sm text-slate-500 mt-1">{transactions.length} recent transactions</p>
                            </div>
                            <ShoppingCart className="h-6 w-6 text-indigo-500" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {transactions.length === 0 ? (
                                <div className="text-center py-8">
                                    <Package className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                                    <p className="text-slate-500 font-medium">No transactions yet</p>
                                    <p className="text-sm text-slate-400 mt-1">Start creating sales to see them here</p>
                                </div>
                            ) : (
                                transactions.map((transaction, index) => {
                                    const initials = transaction.customer?.name.split(' ').map(n => n[0]).join('').toUpperCase() || 'UN';
                                    const colors = [
                                        'from-indigo-500 to-purple-600',
                                        'from-cyan-500 to-blue-600',
                                        'from-emerald-500 to-teal-600',
                                        'from-pink-500 to-rose-600',
                                        'from-amber-500 to-orange-600'
                                    ];
                                    const bgColors = [
                                        'from-indigo-50 to-purple-50 border-indigo-100',
                                        'from-cyan-50 to-blue-50 border-cyan-100',
                                        'from-emerald-50 to-teal-50 border-emerald-100',
                                        'from-pink-50 to-rose-50 border-pink-100',
                                        'from-amber-50 to-orange-50 border-amber-100'
                                    ];
                                    return (
                                        <div key={transaction.id} className={`flex items-center p-3 rounded-lg bg-gradient-to-r border ${bgColors[index % bgColors.length]}`}>
                                            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${colors[index % colors.length]} flex items-center justify-center text-white font-bold text-sm`}>
                                                {initials}
                                            </div>
                                            <div className="ml-4 space-y-1 flex-1">
                                                <p className="text-sm font-semibold text-slate-800">{transaction.customer?.name || 'Unknown'}</p>
                                                <p className="text-xs text-slate-500">{new Date(transaction.date).toLocaleDateString('en-IN')}</p>
                                            </div>
                                            <div className="font-bold text-green-600">+₹{transaction.totalAmount.toLocaleString('en-IN')}</div>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid gap-6 md:grid-cols-3">
                <Card className="glass-effect border-none shadow-lg card-hover cursor-pointer">
                    <CardContent className="p-6">
                        <div className="flex items-center">
                            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl">
                                <Package className="h-6 w-6 text-white" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-slate-600">Total Products</p>
                                <p className="text-2xl font-bold text-slate-900">145</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-effect border-none shadow-lg card-hover cursor-pointer">
                    <CardContent className="p-6">
                        <div className="flex items-center">
                            <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl">
                                <AlertTriangle className="h-6 w-6 text-white" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-slate-600">Low Stock Items</p>
                                <p className="text-2xl font-bold text-slate-900">8</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-effect border-none shadow-lg card-hover cursor-pointer">
                    <CardContent className="p-6">
                        <div className="flex items-center">
                            <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                                <ShoppingCart className="h-6 w-6 text-white" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-slate-600">Pending Orders</p>
                                <p className="text-2xl font-bold text-slate-900">23</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
