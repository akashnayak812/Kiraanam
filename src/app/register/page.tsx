'use client'

import { useActionState, useState } from 'react'
import { registerUser } from '@/app/actions/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Eye, EyeOff, User, Mail, Lock, Phone, MapPin, CheckCircle2 } from 'lucide-react'

export default function RegisterPage() {
    const [state, formAction, isPending] = useActionState(registerUser, undefined)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 p-6 overflow-hidden relative">
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-200/30 via-transparent to-transparent"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-lg z-10"
            >
                <Card className="glass-effect border-none shadow-2xl">
                    <CardHeader className="text-center pb-4">
                        <h1 className="text-4xl font-bold gradient-text mb-2">
                            Kiranam
                        </h1>
                        <CardTitle className="text-2xl text-slate-800">Create Account</CardTitle>
                        <p className="text-sm text-slate-600 mt-2">Join us to manage your rice store efficiently</p>
                    </CardHeader>
                    <CardContent className="space-y-5">
                        {state?.success && (
                            <motion.div 
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3"
                            >
                                <CheckCircle2 className="h-5 w-5 text-green-600" />
                                <div>
                                    <p className="text-sm text-green-700 font-medium">Account created successfully!</p>
                                    <Link href="/login" className="text-sm text-green-600 underline">Click here to sign in</Link>
                                </div>
                            </motion.div>
                        )}

                        {state?.error && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                                <p className="text-sm text-red-600 text-center font-medium">{state.error}</p>
                            </div>
                        )}

                        <form action={formAction} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700" htmlFor="name">Full Name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <Input
                                            id="name"
                                            name="name"
                                            placeholder="John Doe"
                                            className="pl-10 bg-white border-slate-200 focus:border-indigo-500 text-slate-900 h-11"
                                            required
                                        />
                                    </div>
                                    {state?.errors?.name && (
                                        <p className="text-xs text-red-500">{state.errors.name[0]}</p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700" htmlFor="username">Username</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">@</span>
                                        <Input
                                            id="username"
                                            name="username"
                                            placeholder="johndoe"
                                            className="pl-8 bg-white border-slate-200 focus:border-indigo-500 text-slate-900 h-11"
                                            required
                                        />
                                    </div>
                                    {state?.errors?.username && (
                                        <p className="text-xs text-red-500">{state.errors.username[0]}</p>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700" htmlFor="email">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="john@example.com"
                                        className="pl-10 bg-white border-slate-200 focus:border-indigo-500 text-slate-900 h-11"
                                        required
                                    />
                                </div>
                                {state?.errors?.email && (
                                    <p className="text-xs text-red-500">{state.errors.email[0]}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700" htmlFor="password">Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <Input
                                            id="password"
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="••••••••"
                                            className="pl-10 pr-10 bg-white border-slate-200 focus:border-indigo-500 text-slate-900 h-11"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        >
                                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </button>
                                    </div>
                                    {state?.errors?.password && (
                                        <p className="text-xs text-red-500">{state.errors.password[0]}</p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700" htmlFor="confirmPassword">Confirm Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                        <Input
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            type={showConfirmPassword ? "text" : "password"}
                                            placeholder="••••••••"
                                            className="pl-10 pr-10 bg-white border-slate-200 focus:border-indigo-500 text-slate-900 h-11"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        >
                                            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </button>
                                    </div>
                                    {state?.errors?.confirmPassword && (
                                        <p className="text-xs text-red-500">{state.errors.confirmPassword[0]}</p>
                                    )}
                                </div>
                            </div>

                            <Button 
                                type="submit" 
                                className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white h-12 text-base font-semibold shadow-lg shadow-indigo-500/30" 
                                disabled={isPending}
                            >
                                {isPending ? 'Creating Account...' : 'Create Account'}
                            </Button>
                        </form>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-slate-200" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white px-3 text-slate-500 font-semibold">Already have an account?</span>
                            </div>
                        </div>

                        <Button 
                            variant="outline" 
                            className="w-full border-indigo-200 text-indigo-600 hover:bg-indigo-50 h-11" 
                            asChild
                        >
                            <Link href="/login">Sign In Instead</Link>
                        </Button>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    )
}
