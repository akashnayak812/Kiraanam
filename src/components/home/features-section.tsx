'use client'

import { motion } from 'framer-motion'
import { Leaf, ShieldCheck, Truck, Users } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const features = [
    {
        icon: Leaf,
        title: "Direct Sourcing",
        description: "We partner directly with farmers to ensure fair trade and the freshest produce for your kitchen."
    },
    {
        icon: ShieldCheck,
        title: "Quality Assured",
        description: "Every grain passes through our rigorous 40-step quality check process before it reaches you."
    },
    {
        icon: Truck,
        title: "Swift Delivery",
        description: "Order by 2 PM and get same-day delivery guaranteed in select metro locations."
    },
    {
        icon: Users,
        title: "Community First",
        description: "A portion of every purchase goes back to supporting our farming communities."
    }
]

export function FeaturesSection() {
    return (
        <section className="py-24 bg-[#050505] relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-violet-900/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-4">
                        Why Choose Kiraanam?
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                        We don't just sell groceries; we deliver a promise of quality, purity, and trust with every order.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => {
                        const Icon = feature.icon
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors h-full">
                                    <CardContent className="p-8 flex flex-col items-center text-center">
                                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-6 text-violet-400">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                                        <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
