'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LogoutButton } from '@/components/LogoutButton';
import { Home, Users, ShoppingCart, CreditCard, Box, BarChart3, Settings, Sparkles } from 'lucide-react';

const links = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Customers', href: '/dashboard/customers', icon: Users },
    { name: 'Transactions', href: '/dashboard/transactions', icon: ShoppingCart },
    { name: 'Payments', href: '/dashboard/payments', icon: CreditCard },
    { name: 'Inventory', href: '/dashboard/inventory', icon: Box },
    { name: 'Reports', href: '/dashboard/reports', icon: BarChart3 },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function SideNav() {
    const pathname = usePathname();

    return (
        <div className="flex h-full w-64 flex-col glass-effect border-r border-slate-200 shadow-xl">
            {/* Logo Section */}
            <div className="flex h-20 items-center justify-center px-6 border-b border-slate-200">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
                        <Sparkles className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-2xl font-bold gradient-text">
                        Kiranam
                    </span>
                </div>
            </div>
            
            {/* Navigation Links */}
            <div className="flex-1 overflow-y-auto py-6">
                <nav className="grid gap-2 px-4">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300",
                                    isActive
                                        ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 transform scale-105"
                                        : "text-slate-600 hover:text-slate-900 hover:bg-white/80 hover:shadow-md"
                                )}
                            >
                                <Icon className="h-5 w-5" />
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>
            
            {/* Logout Section */}
            <div className="p-4 border-t border-slate-200">
                <LogoutButton />
            </div>
        </div>
    );
}
