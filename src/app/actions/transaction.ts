'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { ActionState } from '@/app/actions/inventory'
import { verifySession } from '@/lib/session'

// Complex transaction type
export type CartItem = {
    productId: string
    name: string
    unitPrice: number
    quantity: number
}

export async function createTransaction(currentState: ActionState, formData: FormData): Promise<ActionState> {
    const { userId } = await verifySession();
    // We will receive a JSON string for the cart items because FormData is flat
    const cartJson = formData.get('cart') as string
    const customerId = formData.get('customerId') as string
    const amountPaid = parseFloat(formData.get('amountPaid') as string || '0')

    if (!cartJson || !customerId) {
        return { globalError: "Invalid transaction data" }
    }

    const cartItems = JSON.parse(cartJson) as CartItem[]
    if (cartItems.length === 0) return { globalError: "Cart is empty" }

    // Calculate totals
    const totalAmount = cartItems.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0)
    const amountDue = totalAmount - amountPaid

    try {
        await prisma.$transaction(async (tx) => {
            // 1. Create Transaction
            const transaction = await tx.transaction.create({
                data: {
                    customerId,
                    userId,
                    totalAmount,
                    amountPaid,
                    amountDue,
                    status: amountDue <= 0 ? 'PAID' : (amountPaid > 0 ? 'PARTIAL' : 'UNPAID'),
                    type: 'PURCHASE',
                    items: {
                        create: cartItems.map(item => ({
                            productId: item.productId,
                            quantity: item.quantity,
                            unitPrice: item.unitPrice,
                            subtotal: item.quantity * item.unitPrice
                        }))
                    },
                    payments: amountPaid > 0 ? {
                        create: {
                            customerId,
                            amount: amountPaid,
                            method: 'CASH', // Defaulting to CASH for now
                            date: new Date()
                        }
                    } : undefined
                }
            })

            // 2. Reduce Stock
            for (const item of cartItems) {
                await tx.product.update({
                    where: { id: item.productId, userId },
                    data: { stockQuantity: { decrement: item.quantity } }
                })
            }

            // 3. Update Customer Debt/Balance
            if (amountDue > 0) {
                await tx.customer.update({
                    where: { id: customerId, userId },
                    data: { currentDebt: { increment: amountDue } }
                })

                // Log debt history
                await tx.debtHistory.create({
                    data: {
                        customerId,
                        changeAmount: amountDue,
                        newBalance: 0, // Ideally fetch current balance first, simplifying for now
                        description: `Purchase: Transaction #${transaction.id.slice(0, 8)}`
                    }
                })
            }
        })

        revalidatePath('/dashboard/transactions')
        return { success: true, message: "Transaction completed" }

    } catch (error) {
        console.error("Transaction failed:", error)
        return { globalError: "Transaction failed. Please check stock levels." }
    }
}
