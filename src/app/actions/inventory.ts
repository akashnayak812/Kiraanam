'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { verifySession } from '@/lib/session'

const ProductSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    category: z.string().min(2, "Category is required"),
    unitPrice: z.coerce.number().min(0, "Price must be positive"),
    stockQuantity: z.coerce.number().int().min(0, "Stock must be positive"),
    reorderLevel: z.coerce.number().int().min(0).default(10),
    supplierInfo: z.string().optional().nullable().transform(val => val || undefined),
})

export type ActionState = {
    success?: boolean
    message?: string
    errors?: {
        [key: string]: string[]
    }
    globalError?: string
}

export async function getProducts(query?: string) {
    const { userId } = await verifySession();
    try {
        const products = await prisma.product.findMany({
            where: {
                userId,
                ...(query ? {
                    OR: [
                        { name: { contains: query } },
                        { category: { contains: query } },
                    ],
                } : {}),
            },
            orderBy: { name: 'asc' },
        })
        return { success: true, data: products }
    } catch (error) {
        return { success: false, error: "Failed to fetch products" }
    }
}

export async function createProduct(currentState: ActionState, formData: FormData): Promise<ActionState> {
    try {
        const { userId } = await verifySession();
        
        const rawData = {
            name: formData.get('name'),
            category: formData.get('category'),
            unitPrice: formData.get('unitPrice'),
            stockQuantity: formData.get('stockQuantity'),
            reorderLevel: formData.get('reorderLevel') || '10',
            supplierInfo: formData.get('supplierInfo'),
        }
        
        console.log('Creating product with data:', rawData, 'userId:', userId)
        
        const validatedFields = ProductSchema.safeParse(rawData)

        if (!validatedFields.success) {
            console.log('Validation failed:', validatedFields.error.flatten().fieldErrors)
            return { errors: validatedFields.error.flatten().fieldErrors }
        }

        const product = await prisma.product.create({
            data: {
                ...validatedFields.data,
                userId,
            },
        })
        
        console.log('Product created successfully:', product.id)
        revalidatePath('/dashboard/inventory')
        return { success: true, message: 'Product created successfully' }
    } catch (error) {
        console.error('Failed to create product:', error)
        return { globalError: error instanceof Error ? error.message : 'Failed to create product' }
    }
}

export async function updateProduct(id: string, currentState: ActionState, formData: FormData): Promise<ActionState> {
    // Similar to create, but with id
    const validatedFields = ProductSchema.safeParse({
        name: formData.get('name'),
        category: formData.get('category'),
        unitPrice: formData.get('unitPrice'),
        stockQuantity: formData.get('stockQuantity'),
        reorderLevel: formData.get('reorderLevel'),
        supplierInfo: formData.get('supplierInfo'),
    })

    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors }
    }

    const { userId } = await verifySession();
    try {
        await prisma.product.update({
            where: { id, userId },
            data: validatedFields.data,
        })
        revalidatePath('/dashboard/inventory')
        return { success: true, message: 'Product updated successfully' }
    } catch (error) {
        return { globalError: 'Failed to update product' }
    }
}

export async function deleteProduct(id: string): Promise<ActionState> {
    const { userId } = await verifySession();
    try {
        await prisma.product.delete({ where: { id, userId } })
        revalidatePath('/dashboard/inventory')
        return { success: true, message: 'Product deleted' }
    } catch (e) {
        return { globalError: "Failed to delete product" }
    }
}
