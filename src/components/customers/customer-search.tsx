'use client';

import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';
import { Button } from '@/components/ui/button';

export function CustomerSearch() {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();
    const currentQuery = searchParams.get('query') || '';

    const handleSearch = useDebouncedCallback((term: string) => {
        const params = new URLSearchParams(searchParams);
        if (term) {
            params.set('query', term);
        } else {
            params.delete('query');
        }
        replace(`${pathname}?${params.toString()}`);
    }, 300);

    const clearSearch = () => {
        const params = new URLSearchParams(searchParams);
        params.delete('query');
        replace(`${pathname}?${params.toString()}`);
    };

    return (
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <Input
                placeholder="Search customers by name, phone, or email..."
                className="pl-10 pr-10 w-full bg-white border-slate-200 h-12 text-base"
                defaultValue={currentQuery}
                onChange={(e) => handleSearch(e.target.value)}
            />
            {currentQuery && (
                <Button
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-slate-100"
                    onClick={clearSearch}
                >
                    <X className="h-4 w-4 text-slate-400" />
                </Button>
            )}
        </div>
    );
}
