'use client'

import { useState, useActionState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Modal } from '@/components/ui/modal'
import { createPayment, type ActionState } from '@/app/actions/payment'

const initialState: ActionState = {
    message: '',
    errors: {}
}

type Customer = {
    id: string
    name: string
    currentDebt: number
}

export function RecordPaymentDialog({ customers }: { customers: Customer[] }) {
    const [isOpen, setIsOpen] = useState(false)
    const [state, formAction, isPending] = useActionState(createPayment, initialState)
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | undefined>()

    // Close modal on success
    useEffect(() => {
        if (state?.success) {
            setIsOpen(false)
        }
    }, [state?.success])

    return (
        <>
            <Button
                onClick={() => setIsOpen(true)}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 h-12 text-base font-semibold shadow-lg shadow-green-500/30"
            >
                <Plus className="mr-2 h-5 w-5" /> Record Payment
            </Button>

            <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Record Customer Payment"
            >
                <form action={formAction} className="space-y-4">
                    <div className="space-y-2">
                        <label htmlFor="customerId" className="text-sm font-semibold text-slate-700">Customer</label>
                        <select
                            id="customerId"
                            name="customerId"
                            className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-900 h-11"
                            required
                            onChange={(e) => setSelectedCustomer(customers.find(c => c.id === e.target.value))}
                        >
                            <option value="">-- Select Customer --</option>
                            {customers.map(c => (
                                <option key={c.id} value={c.id}>
                                    {c.name} (Debt: ₹{c.currentDebt})
                                </option>
                            ))}
                        </select>
                        {state?.errors?.customerId && (
                            <p className="text-xs text-red-500">{state.errors.customerId[0]}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label htmlFor="amount" className="text-sm font-semibold text-slate-700">Amount (₹)</label>
                            <Input
                                id="amount"
                                name="amount"
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                required
                                max={selectedCustomer ? selectedCustomer.currentDebt : undefined}
                                className="bg-white border-slate-200 text-slate-900 h-11"
                            />
                            {state?.errors?.amount && (
                                <p className="text-xs text-red-500">{state.errors.amount[0]}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="method" className="text-sm font-semibold text-slate-700">Payment Method</label>
                            <select
                                id="method"
                                name="method"
                                className="w-full bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-900 h-11"
                                required
                                defaultValue="CASH"
                            >
                                <option value="CASH">Cash</option>
                                <option value="UPI">UPI</option>
                                <option value="CARD">Card</option>
                            </select>
                            {state?.errors?.method && (
                                <p className="text-xs text-red-500">{state.errors.method[0]}</p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="reference" className="text-sm font-semibold text-slate-700">Reference / Note (Optional)</label>
                        <Input
                            id="reference"
                            name="reference"
                            placeholder="e.g. Txn ID, Note..."
                            className="bg-white border-slate-200 text-slate-900 h-11"
                        />
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <Button type="button" variant="outline" onClick={() => setIsOpen(false)} className="border-slate-200 text-slate-600 hover:bg-slate-50">
                            Cancel
                        </Button>
                        <Button type="submit" className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6" disabled={isPending}>
                            {isPending ? 'Recording...' : 'Save Payment'}
                        </Button>
                    </div>
                    {state?.globalError && (
                        <p className="text-sm text-red-500 text-center bg-red-50 p-2 rounded-lg">{state.globalError}</p>
                    )}
                </form>
            </Modal>
        </>
    )
}
