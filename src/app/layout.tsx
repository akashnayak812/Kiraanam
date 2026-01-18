import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Kiranam | Modern General Store Management',
    description: 'Manage your store with ease. Sales, Debt, and Inventory tracking.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark">
            <body className={outfit.className}>{children}</body>
        </html>
    );
}
