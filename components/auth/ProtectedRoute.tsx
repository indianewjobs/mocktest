'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { LoadingSpinner } from '../ui/LoadingSpinner';

interface ProtectedRouteProps {
    children: React.ReactNode;
    requireAdmin?: boolean;
}

export const ProtectedRoute = ({ children, requireAdmin = false }: ProtectedRouteProps) => {
    const [isAuthorized, setIsAuthorized] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (!userStr) {
            router.push(requireAdmin ? '/admin/login' : '/login');
            return;
        }

        try {
            const user = JSON.parse(userStr);
            if (requireAdmin && user.role !== 'admin') {
                router.push('/admin/login');
                return;
            }
            if (!requireAdmin && user.role !== 'student') {
                router.push('/login');
                return;
            }
            setIsAuthorized(true);
        } catch (e) {
            router.push('/login');
        }
    }, [router, requireAdmin, pathname]);

    if (!isAuthorized) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <LoadingSpinner />
            </div>
        );
    }

    return <>{children}</>;
};
