'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const isLoginPage = pathname === '/admin/login';

    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    if (isLoginPage) {
        return <div className="min-h-screen bg-slate-50">{children}</div>;
    }

    return (
        <ProtectedRoute requireAdmin={true}>
            <div className="flex h-screen bg-slate-50 overflow-hidden">
                <Sidebar isAdmin={true} />
                <main className="flex-1 lg:ml-64 relative overflow-y-auto">
                    <div className="pt-16 lg:pt-0 min-h-full">
                        {children}
                    </div>
                </main>
            </div>
        </ProtectedRoute>
    );
}
