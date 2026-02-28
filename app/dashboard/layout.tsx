'use client';

import React from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ProtectedRoute requireAdmin={false}>
            <div className="flex h-screen bg-slate-50 overflow-hidden">
                <Sidebar isAdmin={false} />
                <main className="flex-1 lg:ml-64 relative overflow-y-auto">
                    <div className="pt-16 lg:pt-0 min-h-full">
                        {children}
                    </div>
                </main>
            </div>
        </ProtectedRoute>
    );
}
