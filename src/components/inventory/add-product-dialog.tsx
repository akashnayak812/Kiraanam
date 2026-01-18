'use client'

import React, { useState, useActionState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Modal } from '@/components/ui/modal'
import { createProduct, type ActionState } from '@/app/actions/inventory'

const initialState: ActionState = {
    message: '',
    errors: {}
}

export function AddProductDialog() {
    const [isOpen, setIsOpen] = useState(false)
    const [state, formAction, isPending] = useActionState(createProduct, initialState)
    const formRef = React.useRef<HTMLFormElement>(null)

    // Close modal and reset form on success
    useEffect(() => {
        if (state?.success) {
            setIsOpen(false)
            formRef.current?.reset()
        }
    }, [state?.success])
    
    // Log state changes for debugging
    useEffect(() => {
        if (state?.globalError || state?.errors) {
            console.log('Form state:', state)
        }
    }, [state])

    return (
        <>
            <Button
                onClick={() => setIsOpen(true)}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-6 h-12 text-base font-semibold shadow-lg shadow-indigo-500/30"
            >
                <Plus className="mr-2 h-5 w-5" /> Add Product
            </Button>

            <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Add New Product"
            >
                <form ref={formRef} action={formAction} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-semibold text-slate-700">Name</label>
                            <Input
                                id="name"
                                name="name"
                                placeholder="e.g. Rice Bag 25kg"
                                required
                                className="bg-white border-slate-200 text-slate-900 h-11"
                            />
                            {state?.errors?.name && (
                                <p className="text-xs text-red-500">{state.errors.name[0]}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="category" className="text-sm font-semibold text-slate-700">Category</label>
                            <Input
                                id="category"
                                name="category"
                                placeholder="e.g. Grains"
                                required
                                className="bg-white border-slate-200 text-slate-900 h-11"
                            />
                            {state?.errors?.category && (
                                <p className="text-xs text-red-500">{state.errors.category[0]}</p>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label htmlFor="unitPrice" className="text-sm font-semibold text-slate-700">Unit Price (₹)</label>
                            <Input
                                id="unitPrice"
                                name="unitPrice"
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                required
                                className="bg-white border-slate-200 text-slate-900 h-11"
                            />
                            {state?.errors?.unitPrice && (
                                <p className="text-xs text-red-500">{state.errors.unitPrice[0]}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="stockQuantity" className="text-sm font-semibold text-slate-700">Stock Qty</label>
                            <Input
                                id="stockQuantity"
                                name="stockQuantity"
                                type="number"
                                placeholder="0"
                                required
                                className="bg-white border-slate-200 text-slate-900 h-11"
                            />
                            {state?.errors?.stockQuantity && (
                                <p className="text-xs text-red-500">{state.errors.stockQuantity[0]}</p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="reorderLevel" className="text-sm font-semibold text-slate-700">Reorder Level (Alert at)</label>
                        <Input
                            id="reorderLevel"
                            name="reorderLevel"
                            type="number"
                            defaultValue="10"
                            className="bg-white border-slate-200 text-slate-900 h-11"
                        />
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <Button type="button" variant="outline" onClick={() => setIsOpen(false)} className="border-slate-200 text-slate-600 hover:bg-slate-50">
                            Cancel
                        </Button>
                        <Button type="submit" className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-6" disabled={isPending}>
                            {isPending ? 'Saving...' : 'Save Product'}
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
