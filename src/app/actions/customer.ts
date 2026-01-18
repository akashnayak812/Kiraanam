'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { verifySession } from '@/lib/session';

export async function createCustomer(formData: FormData) {
    const { userId } = await verifySession();
    const name = formData.get('name') as string;
    const contactNumber = formData.get('contactNumber') as string;
    const email = formData.get('email') as string;
    const address = formData.get('address') as string;

    try {
        await prisma.customer.create({
            data: {
                userId,
                name,
                contactNumber,
                email,
                address,
            },
        });
        revalidatePath('/dashboard/customers');
        return { success: true };
    } catch (error) {
        console.error('Failed to create customer:', error);
        return { success: false, error: 'Failed to create customer' };
    }
}

export async function getCustomers(query?: string) {
    const { userId } = await verifySession();
    try {
        const customers = await prisma.customer.findMany({
            where: {
                userId,
                ...(query ? {
                    OR: [
                        { name: { contains: query } },
                        { contactNumber: { contains: query } },
                    ],
                } : {}),
            },
            orderBy: { registrationDate: 'desc' },
        });
        return customers;
    } catch (error) {
        console.error('Failed to fetch customers:', error);
        return [];
    }
}
