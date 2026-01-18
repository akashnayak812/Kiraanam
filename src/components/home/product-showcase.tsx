'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter } from '@/components/ui/card'

// Mock Data for Showcase
const products = [
    {
        id: 1,
        name: "Premium Sona Masoori",
        price: "₹1,250",
        unit: "25kg",
        image: "/frames/ezgif-frame-040.jpg", // Reusing an existing asset for now as placeholder
        tag: "Best Seller"
    },
    {
        id: 2,
        name: "Organic Toor Dal",
        price: "₹180",
        unit: "1kg",
        image: "/frames/ezgif-frame-030.jpg",
        tag: "New Harvest"
    },
    {
        id: 3,
        name: "Cold Pressed Oil",
        price: "₹340",
        unit: "1L",
        image: "/frames/ezgif-frame-020.jpg",
        tag: "Pure"
    },
    {
        id: 4,
        name: "Kashmiri Walnuts",
        price: "₹850",
        unit: "500g",
        image: "/frames/ezgif-frame-010.jpg",
        tag: "Premium"
    }
]

export function ProductShowcase() {
    return (
        <section className="py-24 bg-[#050505] border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
                            Trending Now
                        </h2>
                        <p className="text-slate-400">Curated picks for your kitchen this week.</p>
                    </div>
                    <Link href="/dashboard">
                        <Button variant="outline" className="text-white border-white/20 hover:bg-white/10 hover:text-white rounded-full group">
                            View Full Catalog <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                        >
                            <Card className="bg-[#0A0A0A] border-white/10 overflow-hidden group hover:border-violet-500/50 transition-all duration-300">
                                <CardContent className="p-0 relative aspect-square">
                                    <div className="absolute top-3 left-3 z-10">
                                        <span className="bg-violet-600/90 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider backdrop-blur-md">
                                            {product.tag}
                                        </span>
                                    </div>
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                                    />
                                    {/* Overlay Gradient */}
                                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 to-transparent" />

                                    <div className="absolute bottom-4 left-4 right-4">
                                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-violet-400 transition-colors">
                                            {product.name}
                                        </h3>
                                        <p className="text-slate-400 text-sm">{product.unit}</p>
                                    </div>
                                </CardContent>
                                <CardFooter className="p-4 flex items-center justify-between bg-white/5 group-hover:bg-violet-900/10 transition-colors border-t border-white/5">
                                    <span className="text-white font-mono text-lg">{product.price}</span>
                                    <Button size="icon" className="h-8 w-8 rounded-full bg-white text-black hover:bg-violet-400 hover:text-white transition-colors">
                                        <ShoppingBag className="w-4 h-4" />
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
