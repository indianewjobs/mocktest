'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
    LayoutDashboard,
    BookOpenCheck,
    Trophy,
    LogOut,
    Menu,
    X,
    PlusCircle,
    List,
    BookOpen
} from 'lucide-react';

interface SidebarProps {
    isAdmin?: boolean;
}

export const Sidebar = ({ isAdmin = false }: SidebarProps) => {
    const pathname = usePathname();
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);

    // Close sidebar on mobile when route changes
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    const studentLinks = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Available Tests', href: '/dashboard/tests', icon: BookOpenCheck },
        { name: 'My Results', href: '/dashboard/results', icon: Trophy },
    ];

    const adminLinks = [
        { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
        { name: 'Create Test', href: '/admin/tests/create', icon: PlusCircle },
        { name: 'View All Tests', href: '/admin/tests', icon: List },
    ];

    const links = isAdmin ? adminLinks : studentLinks;

    const handleLogout = () => {
        localStorage.removeItem('user');
        router.push(isAdmin ? '/admin/login' : '/login');
    };

    return (
        <>
            {/* Mobile menu button */}
            <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-50 px-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xl font-bold text-blue-700">
                    <BookOpen className="w-5 h-5 text-blue-600" /> PrepMaster
                </div>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 -mr-2 text-slate-600 hover:text-slate-900 focus:outline-none"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={`
        fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-200 z-40
        transform transition-transform duration-200 ease-in-out
        flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        pt-16 lg:pt-0
      `}>
                <div className="hidden lg:flex items-center gap-2 h-16 px-6 border-b border-slate-200">
                    <div className="bg-blue-600 p-1.5 rounded-lg">
                        <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">
                        PrepMaster {isAdmin ? 'Admin' : ''}
                    </span>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
                    {links.map((link) => {
                        const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors
                  ${isActive
                                        ? 'bg-blue-50 text-blue-700'
                                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                    }
                `}
                            >
                                <link.icon className={`w-5 h-5 ${isActive ? 'text-blue-700' : 'text-slate-400'}`} />
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-200">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-3 py-2.5 w-full text-left rounded-lg font-medium text-slate-600 hover:bg-red-50 hover:text-red-700 transition-colors"
                    >
                        <LogOut className="w-5 h-5 text-slate-400" />
                        Sign Out
                    </button>
                </div>
            </div>
        </>
    );
};
