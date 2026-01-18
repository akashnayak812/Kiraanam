'use client';

import { logout } from '@/app/actions/auth';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

export function LogoutButton() {
    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={() => logout()}
            className="text-muted-foreground hover:text-red-400"
        >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
        </Button>
    );
}
