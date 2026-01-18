'use server'

import { signIn, signOut } from '@/auth'
import { AuthError } from 'next-auth'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { z } from 'zod'

const RegisterSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    username: z.string().min(3, "Username must be at least 3 characters").regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
})

export type RegisterState = {
    success?: boolean
    error?: string
    errors?: {
        [key: string]: string[]
    }
}

export async function registerUser(
    prevState: RegisterState | undefined,
    formData: FormData,
): Promise<RegisterState> {
    const validatedFields = RegisterSchema.safeParse({
        name: formData.get('name'),
        username: formData.get('username'),
        email: formData.get('email'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
    })

    if (!validatedFields.success) {
        return { errors: validatedFields.error.flatten().fieldErrors }
    }

    const { name, username, email, password } = validatedFields.data

    try {
        // Check if username already exists
        const existingUsername = await prisma.user.findUnique({
            where: { username }
        })
        if (existingUsername) {
            return { error: 'Username already taken. Please choose another.' }
        }

        // Check if email already exists
        const existingEmail = await prisma.user.findUnique({
            where: { email }
        })
        if (existingEmail) {
            return { error: 'Email already registered. Please sign in instead.' }
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Create user
        await prisma.user.create({
            data: {
                name,
                username,
                email,
                password: hashedPassword,
                role: 'USER'
            }
        })

        return { success: true }
    } catch (error) {
        console.error('Registration error:', error)
        return { error: 'Something went wrong. Please try again.' }
    }
}

export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        await signIn('credentials', formData)
    } catch (error) {
        if (error instanceof AuthError) {
            return error.type
        }
        throw error
    }
}

export async function socialLogin(provider: string) {
    await signIn(provider)
}

export async function logout() {
    await signOut()
}

export async function loginWithIdToken(idToken: string) {
    console.log("ACTION: loginWithIdToken called with token length:", idToken?.length)
    try {
        await signIn('credentials', { idToken, redirect: true, redirectTo: '/dashboard' })
    } catch (error) {
        if (error instanceof AuthError) {
            console.error("Detailed Auth Error:", error.type, error.cause)
            return error.type
        }
        throw error // Rethrow for redirect to work
    }
}
