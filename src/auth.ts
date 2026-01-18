
import NextAuth from "next-auth"
import Facebook from "next-auth/providers/facebook"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { authConfig } from "./auth.config"

export const { handlers, signIn, signOut, auth } = NextAuth({
    ...authConfig,
    adapter: PrismaAdapter(prisma),
    session: {
        strategy: "jwt", // Required for Credentials provider with PrismaAdapter
    },
    providers: [
        Google,
        Facebook,
        Credentials({
            credentials: {
                username: { label: "Username", type: "text" },
                password: { label: "Password", type: "password" },
                idToken: { label: "ID Token", type: "text" }, // Add idToken field
            },
            authorize: async (credentials) => {
                const { username, password, idToken } = credentials

                // Scenario 1: Firebase ID Token Login
                if (idToken && typeof idToken === 'string') {
                    // DEV BYPASS
                    if (idToken === 'DEV_BYPASS_TOKEN_xyz') {
                        console.log("Using Dev Bypass Token")
                        const email = "dev@example.com"
                        let user = await prisma.user.findUnique({ where: { email } })
                        if (!user) {
                            user = await prisma.user.create({
                                data: {
                                    email,
                                    username: "dev_user",
                                    name: "Developer",
                                    role: "ADMIN"
                                }
                            })
                        }
                        return user
                    }

                    try {
                        console.log("Verifying Firebase ID Token...")
                        
                        // Use Firebase Auth REST API to verify the token
                        const firebaseApiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY
                        if (!firebaseApiKey) {
                            console.error("Firebase API key not configured")
                            return null
                        }
                        
                        // Get account info using the ID token
                        const res = await fetch(
                            `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${firebaseApiKey}`,
                            {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ idToken })
                            }
                        )
                        
                        if (!res.ok) {
                            const errorText = await res.text()
                            console.error("Token verification failed:", errorText)
                            return null
                        }

                        const data = await res.json()
                        const userInfo = data.users?.[0]
                        
                        if (!userInfo || !userInfo.email) {
                            console.error("No user info found in token response")
                            return null
                        }
                        
                        console.log("Token verified. Email:", userInfo.email)

                        const email = userInfo.email
                        const name = userInfo.displayName || email.split('@')[0]
                        const image = userInfo.photoUrl

                        // Find or Create User
                        let user = await prisma.user.findUnique({ where: { email } })

                        if (!user) {
                            console.log("Creating new user...")
                            const username = email.split('@')[0]
                            // Handle potential username collision roughly
                            const cleanUsername = username.replace(/[^a-zA-Z0-9]/g, '') + Math.floor(Math.random() * 1000)

                            user = await prisma.user.create({
                                data: {
                                    email,
                                    username: cleanUsername, // Generate unique-ish username
                                    name,
                                    image,
                                    role: "USER" // Default role
                                }
                            })
                            console.log("User created:", user.id)
                        } else {
                            console.log("User found:", user.id)
                        }

                        return user
                    } catch (e) {
                        console.error("Token verification crashed", e)
                        return null
                    }
                }

                // Scenario 2: Standard Username/Password Login
                const parsedCredentials = z
                    .object({ username: z.string(), password: z.string() })
                    .safeParse(credentials)

                if (parsedCredentials.success) {
                    const { username, password } = parsedCredentials.data
                    const user = await prisma.user.findUnique({ where: { username } })
                    if (!user) return null

                    if (!user.password) return null;

                    const passwordsMatch = await bcrypt.compare(password, user.password)
                    if (passwordsMatch) return user
                }

                return null
            },
        }),
    ],
    callbacks: {
        ...authConfig.callbacks,
        jwt({ token, user, account }) {
            if (user) {
                token.id = user.id
            }
            return token
        },
        session({ session, token }) {
            if (session.user) {
                // @ts-ignore
                session.user.id = token.id
            }
            return session
        }
    },
})
