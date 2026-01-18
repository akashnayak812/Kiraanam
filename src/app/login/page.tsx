'use client'

import { useActionState } from 'react'
import { authenticate, loginWithIdToken } from '@/app/actions/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'
import { auth } from '@/lib/firebase'
import { GoogleAuthProvider, FacebookAuthProvider, signInWithPopup } from 'firebase/auth'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

function SocialButtons() {
    const router = useRouter()
    
    // Don't render social buttons if Firebase is not configured
    if (!auth) {
        return null;
    }

    const handleFirebaseLogin = async (providerName: 'google' | 'facebook') => {
        try {
            console.log("Starting Firebase Login with:", providerName)
            const provider = providerName === 'google'
                ? new GoogleAuthProvider()
                : new FacebookAuthProvider()

            const result = await signInWithPopup(auth, provider)
            console.log("Firebase Popup Success, User:", result.user.email)
            const idToken = await result.user.getIdToken()
            console.log("Got ID Token, calling server action...")

            await loginWithIdToken(idToken)
            console.log("Server action returned.")

        } catch (error: any) {
            if (error.code === 'auth/cancelled-popup-request' || error.code === 'auth/popup-closed-by-user') {
                console.warn("Login popup was closed before completion.")
                // Optionally show a toast here if you have a toast component
                return;
            }
            console.error("Login Failed", error)
            alert(`Login Failed: ${error.message}`)
        }
    }

    return (
        <div className="grid grid-cols-2 gap-4">
            <Button
                variant="outline"
                className="w-full flex items-center gap-2 bg-white text-black hover:bg-gray-100 border-none"
                onClick={() => handleFirebaseLogin('google')}
            >
                <svg className="h-4 w-4" aria-hidden="true" focusable="false" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                Google
            </Button>
            <Button
                variant="outline"
                className="w-full flex items-center gap-2 bg-[#1877F2] text-white hover:bg-[#1864D9] border-none"
                onClick={() => handleFirebaseLogin('facebook')}
            >
                <svg className="h-4 w-4" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047v-2.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
            </Button>
        </div>
    )
}

function DevLoginButton() {
    if (process.env.NODE_ENV !== 'development') return null;
    return (
        <Button
            variant="ghost"
            className="w-full text-xs text-muted-foreground mt-2"
            onClick={async () => {
                await loginWithIdToken('DEV_BYPASS_TOKEN_xyz')
            }}
        >
            Developer Bypass (Click if stuck)
        </Button>
    )
}

export default function LoginPage() {
    const [state, formAction, isPending] = useActionState(authenticate, undefined)

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 p-6 overflow-hidden relative">
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-200/30 via-transparent to-transparent"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md z-10"
            >
                <Card className="glass-effect border-none shadow-2xl">
                    <CardHeader className="text-center pb-6">
                        <h1 className="text-4xl font-bold gradient-text mb-2">
                            Kiranam
                        </h1>
                        <CardTitle className="text-2xl text-slate-800">Sign In</CardTitle>
                        <p className="text-sm text-slate-600 mt-2">Welcome back! Please sign in to continue</p>
                    </CardHeader>
                    <CardContent className="space-y-6">

                        <SocialButtons />

                        {auth && (
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-slate-200" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-white px-3 text-slate-500 font-semibold">Or with credentials</span>
                                </div>
                            </div>
                        )}

                        <form action={formAction} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700" htmlFor="username">Username</label>
                                <Input
                                    id="username"
                                    name="username"
                                    placeholder="Enter username"
                                    className="bg-white border-slate-200 focus:border-indigo-500 text-slate-900 h-12"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700" htmlFor="password">Password</label>
                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    placeholder="Enter password"
                                    className="bg-white border-slate-200 focus:border-indigo-500 text-slate-900 h-12"
                                />
                            </div>

                            {state === 'CredentialsSignin' && (
                                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                                    <p className="text-sm text-red-600 text-center font-medium">Invalid credentials. Please try again.</p>
                                </div>
                            )}

                            <Button 
                                type="submit" 
                                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white h-12 text-base font-semibold shadow-lg shadow-indigo-500/30" 
                                disabled={isPending}
                            >
                                {isPending ? 'Authenticating...' : 'Sign In'}
                            </Button>
                        </form>

                        <DevLoginButton />

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-slate-200" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white px-3 text-slate-500 font-semibold">New to Kiranam?</span>
                            </div>
                        </div>

                        <Button 
                            variant="outline" 
                            className="w-full border-indigo-200 text-indigo-600 hover:bg-indigo-50 h-11" 
                            asChild
                        >
                            <Link href="/register">Create an Account</Link>
                        </Button>

                    </CardContent>
                </Card>
            </motion.div>
        </div>
    )
}
