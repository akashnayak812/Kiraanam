import 'server-only'
import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'

if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET environment variable is required')
}
const key = new TextEncoder().encode(process.env.JWT_SECRET)

const cookieOptions = {
    name: 'session',
    expires: 24 * 60 * 60 * 1000, // 24 hours
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
}

export async function encrypt(payload: any) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('24h')
        .sign(key)
}

export async function decrypt(session: string | undefined = '') {
    try {
        const { payload } = await jwtVerify(session, key, {
            algorithms: ['HS256'],
        })
        return payload
    } catch (error) {
        return null
    }
}

export async function createSession(userId: string, role: string) {
    const expires = new Date(Date.now() + cookieOptions.expires)
    const session = await encrypt({ userId, role, expires })

    const cookieStore = await cookies()
    cookieStore.set(cookieOptions.name, session, {
        ...cookieOptions,
        expires
    })
}

export async function verifySession() {
    const session = await auth()
    
    if (!session || !session.user) {
        redirect('/login')
    }
    
    // @ts-ignore - id is added in callbacks
    const userId = session.user.id as string
    
    if (!userId) {
        throw new Error('User ID not found in session')
    }
    
    return { isAuth: true, userId, role: 'USER' }
}

export async function deleteSession() {
    const cookieStore = await cookies()
    cookieStore.delete(cookieOptions.name)
}
