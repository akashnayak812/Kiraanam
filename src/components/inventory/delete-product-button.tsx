'use client'

import { useState, useTransition } from 'react'
import { Trash } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { deleteProduct } from '@/app/actions/inventory'

export function DeleteProductButton({ id }: { id: string }) {
    const [isPending, startTransition] = useTransition()

    const handleDelete = async () => {
        if (confirm('Are you sure you want to delete this product? This action cannot be undone.')) {
            startTransition(async () => {
                await deleteProduct(id)
            })
        }
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={handleDelete}
            disabled={isPending}
            className="hover:bg-red-500/20 hover:text-red-400 text-slate-400"
        >
            <Trash className="h-4 w-4" />
        </Button>
    )
}
