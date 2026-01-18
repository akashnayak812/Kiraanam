'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Lock, Bell, Store, Palette, Globe, Save, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const tabs = [
    { id: 'general', label: 'General', icon: Store },
    { id: 'account', label: 'Account', icon: User },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
]

export function SettingsView() {
    const [activeTab, setActiveTab] = useState('general')

    return (
        <div className="flex flex-col lg:flex-row gap-8 h-full">
            {/* Sidebar Navigation */}
            <aside className="lg:w-64 space-y-3">
                {tabs.map((tab) => {
                    const Icon = tab.icon
                    const isActive = activeTab === tab.id
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-5 py-4 rounded-xl text-sm font-semibold transition-all duration-300 ${isActive
                                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 transform scale-105'
                                : 'text-slate-600 hover:text-slate-900 hover:bg-white/80 glass-effect'
                                }`}
                        >
                            <Icon className="h-5 w-5" />
                            {tab.label}
                        </button>
                    )
                })}
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 space-y-6">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {activeTab === 'general' && (
                        <Card className="glass-effect border-none shadow-lg">
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg">
                                        <Store className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-2xl text-slate-900">Store Information</CardTitle>
                                        <CardDescription className="text-slate-600">Manage your store details and public profile.</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <Separator className="bg-slate-200" />
                            <CardContent className="space-y-6 pt-6">
                                <div className="space-y-3">
                                    <label className="text-sm font-semibold text-slate-700">Store Name</label>
                                    <Input 
                                        defaultValue="Kiranam Store" 
                                        className="bg-white border-slate-200 text-slate-900 focus:border-indigo-500 focus:ring-indigo-500 h-12 text-base" 
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-sm font-semibold text-slate-700">Description</label>
                                    <Input 
                                        defaultValue="Premium General Store" 
                                        className="bg-white border-slate-200 text-slate-900 focus:border-indigo-500 focus:ring-indigo-500 h-12 text-base" 
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-3">
                                        <label className="text-sm font-semibold text-slate-700">Currency</label>
                                        <select className="w-full bg-white border border-slate-200 rounded-lg h-12 px-4 text-base text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                                            <option>INR (₹)</option>
                                            <option>USD ($)</option>
                                            <option>EUR (€)</option>
                                        </select>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-sm font-semibold text-slate-700">Timezone</label>
                                        <select className="w-full bg-white border border-slate-200 rounded-lg h-12 px-4 text-base text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                                            <option>IST (GMT+5:30)</option>
                                            <option>UTC</option>
                                            <option>PST (GMT-8)</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3 h-12 text-base font-semibold shadow-lg shadow-green-500/30 transition-all hover:shadow-xl">
                                        <Save className="mr-2 h-5 w-5" /> Save Changes
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {activeTab === 'appearance' && (
                        <Card className="glass-effect border-none shadow-lg">
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-gradient-to-br from-pink-500 to-rose-600 rounded-lg">
                                        <Palette className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <CardTitle className="text-2xl text-slate-900">Appearance</CardTitle>
                                        <CardDescription className="text-slate-600">Customize the look and feel of the dashboard.</CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <Separator className="bg-slate-200" />
                            <CardContent className="space-y-6 pt-6">
                                <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-slate-50 to-indigo-50 border border-slate-200">
                                    <div className="space-y-1">
                                        <div className="text-base font-semibold text-slate-900">Light Mode</div>
                                        <div className="text-sm text-slate-600">Bright and clean modern interface</div>
                                    </div>
                                    <Switch defaultChecked className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-indigo-500 data-[state=checked]:to-purple-600" />
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-slate-50 to-purple-50 border border-slate-200">
                                    <div className="space-y-1">
                                        <div className="text-base font-semibold text-slate-900">3D Animations</div>
                                        <div className="text-sm text-slate-600">Enable high-quality 3D assets and effects</div>
                                    </div>
                                    <Switch defaultChecked className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-purple-500 data-[state=checked]:to-pink-600" />
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-slate-50 to-cyan-50 border border-slate-200">
                                    <div className="space-y-1">
                                        <div className="text-base font-semibold text-slate-900">Glassmorphism</div>
                                        <div className="text-sm text-slate-600">Enable translucent glass effects</div>
                                    </div>
                                    <Switch defaultChecked className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-cyan-500 data-[state=checked]:to-blue-600" />
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-slate-50 to-green-50 border border-slate-200">
                                    <div className="space-y-1">
                                        <div className="text-base font-semibold text-slate-900">Smooth Animations</div>
                                        <div className="text-sm text-slate-600">Enable page transition animations</div>
                                    </div>
                                    <Switch defaultChecked className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-green-500 data-[state=checked]:to-emerald-600" />
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {['account', 'notifications', 'security'].includes(activeTab) && (
                        <Card className="glass-effect border-none shadow-lg">
                            <CardContent className="flex flex-col items-center justify-center py-20">
                                <div className="p-6 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl mb-6">
                                    {activeTab === 'account' && <User className="h-12 w-12 text-indigo-600" />}
                                    {activeTab === 'notifications' && <Bell className="h-12 w-12 text-purple-600" />}
                                    {activeTab === 'security' && <Lock className="h-12 w-12 text-rose-600" />}
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-2">Coming Soon</h3>
                                <p className="text-base text-slate-600 mb-6">This module is under development.</p>
                                <div className="flex items-center gap-2 text-sm text-indigo-600 font-semibold">
                                    <CheckCircle className="h-4 w-4" />
                                    <span>Stay tuned for updates</span>
                                </div>
                            </CardContent>
                        </Card>
                    )}
                </motion.div>
            </main>
        </div>
    )
}
