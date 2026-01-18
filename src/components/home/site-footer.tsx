'use client'

import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function SiteFooter() {
    return (
        <footer className="bg-black border-t border-white/10 pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-white">Kiraanam.</h2>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                            Redefining the grocery experience with quality, transparency, and technology.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                                <Instagram className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                                <Twitter className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                                <Facebook className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Shop</h3>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link href="#" className="hover:text-violet-400 transition-colors">Rice & Grains</Link></li>
                            <li><Link href="#" className="hover:text-violet-400 transition-colors">Dal & Pulses</Link></li>
                            <li><Link href="#" className="hover:text-violet-400 transition-colors">Oils & Ghee</Link></li>
                            <li><Link href="#" className="hover:text-violet-400 transition-colors">Dry Fruits</Link></li>
                            <li><Link href="/dashboard" className="text-violet-400 hover:text-violet-300">View All Categories</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6">Company</h3>
                        <ul className="space-y-3 text-sm text-slate-400">
                            <li><Link href="#" className="hover:text-violet-400 transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-violet-400 transition-colors">Our Farmers</Link></li>
                            <li><Link href="#" className="hover:text-violet-400 transition-colors">Quality Assurance</Link></li>
                            <li><Link href="#" className="hover:text-violet-400 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-violet-400 transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Stay Updated</h3>
                        <p className="text-slate-400 text-sm mb-4">Subscribe to our newsletter for exclusive deals.</p>
                        <div className="flex flex-col gap-3">
                            <Input
                                placeholder="Email address"
                                className="bg-white/5 border-white/10 text-white placeholder:text-slate-600 focus:border-violet-500"
                            />
                            <Button className="w-full bg-violet-600 hover:bg-violet-700 text-white">
                                Subscribe
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                    <p>© 2026 Kiraanam Inc. All rights reserved.</p>
                    <p>Designed for the future of retail.</p>
                </div>
            </div>
        </footer>
    )
}
