'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const Navbar = () => {
    const pathname = usePathname();

    // Don't show public navbar on dashboard or admin routes
    if (pathname.includes('/dashboard') || pathname.includes('/admin')) {
        return null;
    }

    return (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="bg-blue-600 p-1.5 rounded-lg">
                                <BookOpen className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
                                PrepMaster
                            </span>
                        </Link>
                    </div>

                    <div className="hidden md:flex space-x-8">
                        <Link href="#features" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Features</Link>
                        <Link href="#tests" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Popular Tests</Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        <Link href="/login">
                            <Button variant="ghost">Log in</Button>
                        </Link>
                        <Link href="/register">
                            <Button variant="primary">Start Free Trial</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};
