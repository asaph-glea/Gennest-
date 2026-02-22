"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboardIcon, FolderIcon, ImageIcon, CheckCircleIcon, CreditCardIcon, SettingsIcon } from "lucide-react";

export default function Sidebar() {
    const pathname = usePathname();

    const navItems = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboardIcon },
        { name: 'Projects', href: '/dashboard/projects', icon: FolderIcon },
        { name: 'Assets', href: '/dashboard/assets', icon: ImageIcon },
        { name: 'Brand Kit', href: '/dashboard/brand-kit', icon: CheckCircleIcon },
        { name: 'Billing & Credits', href: '/dashboard/billing', icon: CreditCardIcon },
        { name: 'Settings', href: '/dashboard/settings', icon: SettingsIcon },
    ];

    return (
        <aside className="w-64 h-screen hidden md:flex flex-col border-r border-white/10 glass fixed left-0 top-0 pt-6 z-40">
            <div className="px-6 pb-6 border-b border-white/10 mb-6">
                <Link href='/' className="flex items-center gap-2">
                    <div className="size-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">G</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white">Gennest</span>
                </Link>
            </div>

            <div className="flex-1 px-4 space-y-1">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition text-sm font-medium ${pathname === item.href
                                ? 'bg-white/10 text-white'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        <item.icon className="size-4.5" />
                        {item.name}
                    </Link>
                ))}
            </div>

            <div className="p-4 m-4 rounded-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
                <p className="text-xs text-gray-400 mb-2">Credit usage</p>
                <div className="w-full bg-black/50 rounded-full h-1.5 mb-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-1.5 rounded-full" style={{ width: '80%' }}></div>
                </div>
                <p className="text-sm text-white font-medium">10 / 50 credits</p>
                <button className="mt-3 w-full py-1.5 text-xs font-medium rounded-lg bg-white/10 hover:bg-white/20 transition text-white">
                    Upgrade Plan
                </button>
            </div>
        </aside>
    );
}
