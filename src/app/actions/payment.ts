'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { verifySession } from '@/lib/session'

export type ActionState = {
    success?: boolean
    message?: string
    errors?: {
        [key: string]: string[]
    }
    globalError?: string
}

const PaymentSchema = z.object({
    customerId: z.string().min(1, "Customer is required"),
    amount: z.coerce.number().positive("Amount must be positive"),
    method: z.string().min(1, "Payment method is required"),
    reference: z.string().optional(),
})

export async function createPayment(currentState: ActionState, formData: FormData): Promise<ActionState> {
    const { userId } = await verifySession();
    const validatedFields = PaymentSchema.safeParse({
        customerId: formData.get('customerId'),
        amount: formData.get('amount'),
        method: formData.get('method'),
        reference: formData.get('reference'),
    })

    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors }
    }

    const { customerId, amount, method, reference } = validatedFields.data

    try {
        await prisma.$transaction(async (tx) => {
            // 1. Create Payment
            await tx.payment.create({
                data: {
                    customerId,
                    amount,
                    method,
                    reference
                }
            })

            // 2. Update Customer Debt (Decrease debt)
            const customer = await tx.customer.update({
                where: { id: customerId, userId },
                data: { currentDebt: { decrement: amount } }
            })

            // 3. Log Debt History
            await tx.debtHistory.create({
                data: {
                    customerId,
                    changeAmount: -amount, // Negative for debt reduction
                    newBalance: customer.currentDebt,
                    description: `Payment Received via ${method}`
                }
            })
        })

        revalidatePath('/dashboard/payments')
        revalidatePath('/dashboard/transactions') // Customer debt shown there
        return { success: true, message: 'Payment recorded successfully' }
    } catch (error) {
        console.error('Payment creation failed:', error)
        return { globalError: 'Failed to record payment' }
    }
}

export async function createPaymentForCustomer(currentState: ActionState | undefined, formData: FormData): Promise<ActionState> {
    const { userId } = await verifySession();
    const validatedFields = PaymentSchema.safeParse({
        customerId: formData.get('customerId'),
        amount: formData.get('amount'),
        method: formData.get('method'),
        reference: formData.get('reference'),
    })

    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors }
    }

    const { customerId, amount, method, reference } = validatedFields.data

    try {
        // Verify the customer belongs to this user
        const customer = await prisma.customer.findFirst({
            where: { id: customerId, userId }
        })

        if (!customer) {
            return { globalError: 'Customer not found' }
        }

        if (amount > customer.currentDebt) {
            return { errors: { amount: ['Amount cannot exceed the outstanding balance'] } }
        }

        await prisma.$transaction(async (tx) => {
            // 1. Create Payment
            await tx.payment.create({
                data: {
                    customerId,
                    amount,
                    method,
                    reference: reference || null
                }
            })

            // 2. Update Customer Debt (Decrease debt)
            const updatedCustomer = await tx.customer.update({
                where: { id: customerId },
                data: { currentDebt: { decrement: amount } }
            })

            // 3. Log Debt History
            await tx.debtHistory.create({
                data: {
                    customerId,
                    changeAmount: -amount,
                    newBalance: updatedCustomer.currentDebt,
                    description: `Payment Received via ${method}`
                }
            })
        })

        revalidatePath('/dashboard/payments')
        revalidatePath('/dashboard/customers')
        revalidatePath(`/dashboard/customers/${customerId}/history`)
        return { success: true, message: `₹${amount.toLocaleString('en-IN')} payment recorded successfully!` }
    } catch (error) {
        console.error('Payment creation failed:', error)
        return { globalError: 'Failed to record payment. Please try again.' }
    }
}
