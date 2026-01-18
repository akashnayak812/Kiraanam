'use client'

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, TooltipProps } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

type SalesData = {
    date: string
    total: number
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-900 border border-white/10 p-2 rounded shadow-lg text-xs">
                <p className="font-bold text-slate-200">{label}</p>
                <p className="text-emerald-400">₹{payload[0].value?.toFixed(2)}</p>
            </div>
        )
    }
    return null
}

export function SalesChart({ data }: { data: SalesData[] }) {
    return (
        <Card className="border-white/10 glass-panel bg-slate-900/40 col-span-2 md:col-span-3">
            <CardHeader>
                <CardTitle className="text-slate-200">Revenue Overview</CardTitle>
                <CardDescription className="text-slate-400">Daily sales for the past 30 days</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
                <ResponsiveContainer width="100%" height={350}>
                    <BarChart data={data}>
                        <XAxis
                            dataKey="date"
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `₹${value}`}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }} />
                        <Bar
                            dataKey="total"
                            fill="currentColor"
                            radius={[4, 4, 0, 0]}
                            className="fill-emerald-500"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    )
}
