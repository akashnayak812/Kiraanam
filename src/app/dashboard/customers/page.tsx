import { getCustomers } from '@/app/actions/customer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Search, History, CreditCard } from 'lucide-react';
import Link from 'next/link';
import { CustomerSearch } from '@/components/customers/customer-search';

export default async function CustomersPage({
    searchParams
}: {
    searchParams?: Promise<{ query?: string }>
}) {
    const params = await searchParams;
    const query = params?.query || '';
    const customers = await getCustomers(query);

    return (
        <div className="space-y-8 pb-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold tracking-tight gradient-text mb-2">Customers</h1>
                    <p className="text-slate-600">
                        Manage your customer base and view their debts.
                    </p>
                </div>
                <Button asChild className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-6 py-3 h-12 text-base font-semibold shadow-lg shadow-indigo-500/30">
                    <Link href="/dashboard/customers/new">
                        <Plus className="mr-2 h-5 w-5" /> Add Customer
                    </Link>
                </Button>
            </div>

            <div className="glass-effect p-4 rounded-xl border-none shadow-md">
                <CustomerSearch />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {customers.map((customer) => (
                    <Card key={customer.id} className="glass-effect border-none shadow-lg card-hover">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-xl font-medium">
                                {customer.name}
                            </CardTitle>
                            <div className={`text-sm font-bold px-3 py-1 rounded-full ${customer.currentDebt > 0 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                ₹{customer.currentDebt.toFixed(2)}
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-sm text-slate-600 space-y-1">
                                <p>📱 {customer.contactNumber || 'No contact'}</p>
                                <p className="truncate">📍 {customer.address || 'No address'}</p>
                            </div>
                            <div className="mt-4 flex gap-2">
                                <Button size="sm" variant="outline" className="flex-1 border-indigo-200 hover:bg-indigo-50" asChild>
                                    <Link href={`/dashboard/customers/${customer.id}/history`}>
                                        <History className="mr-1 h-4 w-4" /> History
                                    </Link>
                                </Button>
                                <Button size="sm" className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white" asChild>
                                    <Link href={`/dashboard/customers/${customer.id}/pay`}>
                                        <CreditCard className="mr-1 h-4 w-4" /> Pay
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {customers.length === 0 && (
                    <div className="col-span-full text-center py-16">
                        <div className="text-6xl mb-4">🔍</div>
                        <p className="text-xl font-semibold text-slate-700 mb-2">No customers found</p>
                        <p className="text-slate-500">{query ? `No results for "${query}"` : 'Add your first customer to get started!'}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
