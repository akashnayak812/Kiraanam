'use client'

import { useState } from 'react'
import { Plus, Minus, Trash, ShoppingCart, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { createTransaction } from '@/app/actions/transaction'
import { useRouter } from 'next/navigation'

type Product = {
    id: string
    name: string
    unitPrice: number
    stockQuantity: number
}

type Customer = {
    id: string
    name: string
    currentDebt: number
}

type CartItem = Product & { quantity: number }

export default function PosInterface({ products, customers }: { products: Product[], customers: Customer[] }) {
    const router = useRouter()
    const [cart, setCart] = useState<CartItem[]>([])
    const [selectedCustomer, setSelectedCustomer] = useState<string>('')
    const [amountPaid, setAmountPaid] = useState<string>('')
    const [searchTerm, setSearchTerm] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Filter products
    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

    // Add to Cart
    const addToCart = (product: Product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id)
            if (existing) {
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            }
            return [...prev, { ...product, quantity: 1 }]
        })
    }

    // Remove from Cart
    const removeFromCart = (productId: string) => {
        setCart(prev => prev.filter(item => item.id !== productId))
    }

    // Update Quantity
    const updateQuantity = (productId: string, delta: number) => {
        setCart(prev => prev.map(item => {
            if (item.id === productId) {
                const newQty = Math.max(1, item.quantity + delta)
                return { ...item, quantity: newQty }
            }
            return item
        }))
    }

    // Calculations
    const totalAmount = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0)
    const pendingBalance = totalAmount - (parseFloat(amountPaid) || 0)

    // Checkout
    const handleCheckout = async () => {
        if (!selectedCustomer) {
            alert("Please select a customer")
            return
        }
        if (cart.length === 0) {
            alert("Cart is empty")
            return
        }

        setIsSubmitting(true)
        const formData = new FormData()
        formData.append('customerId', selectedCustomer)
        formData.append('cart', JSON.stringify(cart.map(item => ({
            productId: item.id,
            name: item.name,
            unitPrice: item.unitPrice,
            quantity: item.quantity
        }))))
        formData.append('amountPaid', amountPaid || '0')

        const result = await createTransaction({} as any, formData)

        setIsSubmitting(false)
        if (result.success) {
            alert("Transaction Successful!")
            router.push('/dashboard/transactions')
            router.refresh()
        } else {
            alert(result.globalError || "Transaction Failed")
        }
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-140px)]">
            {/* Left: Product Picker */}
            <div className="lg:col-span-2 space-y-4 flex flex-col h-full">
                <Input
                    placeholder="Search Products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-white border-slate-200 text-slate-900 h-11"
                />

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 overflow-y-auto pr-2 pb-20">
                    {filteredProducts.map(product => (
                        <Card
                            key={product.id}
                            className="glass-effect border-none cursor-pointer hover:shadow-lg transition-all card-hover group"
                            onClick={() => addToCart(product)}
                        >
                            <CardContent className="p-4">
                                <div className="font-semibold text-slate-900 truncate">{product.name}</div>
                                <div className="flex justify-between items-end mt-2">
                                    <span className="text-indigo-600 font-bold">₹{product.unitPrice}</span>
                                    <Badge variant={product.stockQuantity < 5 ? "destructive" : "secondary"} className="text-xs">
                                        Qty: {product.stockQuantity}
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Right: Cart & Checkout */}
            <Card className="flex flex-col h-full border-none glass-effect shadow-xl">
                <CardHeader className="border-b border-slate-200 pb-4">
                    <CardTitle className="flex items-center gap-2 text-slate-900">
                        <ShoppingCart className="h-5 w-5 text-indigo-600" /> Current Sale
                    </CardTitle>
                </CardHeader>

                {/* Cart Items */}
                <CardContent className="flex-1 overflow-y-auto py-4 space-y-3">
                    {cart.length === 0 && (
                        <div className="text-center text-slate-500 mt-10">Cart is empty</div>
                    )}
                    {cart.map(item => (
                        <div key={item.id} className="flex justify-between items-center bg-slate-100 p-3 rounded-lg">
                            <div className="flex-1">
                                <div className="text-sm font-medium text-slate-900">{item.name}</div>
                                <div className="text-xs text-slate-500">₹{item.unitPrice} x {item.quantity}</div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-slate-200 rounded"><Minus className="h-3 w-3 text-slate-600" /></button>
                                <span className="text-sm w-4 text-center text-slate-900">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-slate-200 rounded"><Plus className="h-3 w-3 text-slate-600" /></button>
                                <button onClick={() => removeFromCart(item.id)} className="p-1 text-red-500 hover:bg-red-100 rounded ml-1"><Trash className="h-3 w-3" /></button>
                            </div>
                        </div>
                    ))}
                </CardContent>

                {/* Checkout Section */}
                <div className="p-4 border-t border-slate-200 space-y-4 bg-slate-50/50 rounded-b-xl">
                    <div className="space-y-2">
                        <label className="text-xs text-slate-600 font-semibold">Select Customer</label>
                        <select
                            className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-900"
                            value={selectedCustomer}
                            onChange={(e) => setSelectedCustomer(e.target.value)}
                        >
                            <option value="">-- Choose Customer --</option>
                            {customers.map(c => (
                                <option key={c.id} value={c.id}>{c.name} (Debt: ₹{c.currentDebt})</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-600">Total</span>
                            <span className="font-bold text-slate-900 text-lg">₹{totalAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-slate-600 w-20">Paid Amount</span>
                            <Input
                                type="number"
                                className="h-10 bg-white border-slate-200 text-right text-slate-900"
                                placeholder="0.00"
                                value={amountPaid}
                                onChange={(e) => setAmountPaid(e.target.value)}
                            />
                        </div>
                        <div className="flex justify-between text-xs text-red-600">
                            <span>Balance Due (Debt)</span>
                            <span className="font-semibold">₹{pendingBalance.toFixed(2)}</span>
                        </div>
                    </div>

                    <Button
                        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold h-12"
                        onClick={handleCheckout}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Processing...' : 'Complete Sale'}
                    </Button>
                </div>
            </Card>
        </div>
    )
}
