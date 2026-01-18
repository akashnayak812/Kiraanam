import { prisma } from '@/lib/prisma'
import PosInterface from '@/components/transactions/pos-interface'
import { verifySession } from '@/lib/session'

export default async function NewTransactionPage() {
    const { userId } = await verifySession();
    // Fetch data for the POS
    const products = await prisma.product.findMany({
        where: { userId },
        select: { id: true, name: true, unitPrice: true, stockQuantity: true },
        orderBy: { name: 'asc' }
    })

    const customers = await prisma.customer.findMany({
        where: { userId },
        select: { id: true, name: true, currentDebt: true },
        orderBy: { name: 'asc' }
    })

    return (
        <div className="h-full">
            <div className="mb-4">
                <h1 className="text-2xl font-bold text-white">New Sale (POS)</h1>
            </div>

            <PosInterface products={products} customers={customers} />
        </div>
    )
}
