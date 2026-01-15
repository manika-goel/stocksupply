"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, Package, Users, LogOut } from 'lucide-react'; // Premium Icons

export default function Sidebar() {
    const pathname = usePathname();

    const menuItems = [
        // Dashboard ka path check karein agar aapka page /dashboard folder mein hai
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutGrid size={20} /> },
        { name: 'Products', path: '/products', icon: <Package size={20} /> },
        { name: 'Suppliers', path: '/suppliers', icon: <Users size={20} /> },
    ];

    return (
        <aside className="w-64 bg-[#0F172A] h-screen fixed left-0 top-0 p-6 text-white border-r border-slate-800 flex flex-col">
            {/* Logo Section */}
            <div className="flex items-center gap-3 mb-12 px-2">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <Package size={22} className="text-white" />
                </div>
                <h1 className="text-xl font-bold tracking-tight">Inventory Pro</h1>
            </div>

            {/* Navigation Menu */}
            <nav className="space-y-2 flex-1">
                {menuItems.map((item) => {
                    // Exact match check taaki sirf wahi link blue ho jo active hai
                    const isActive = pathname === item.path;
                    
                    return (
                        <Link
                            key={item.path}
                            href={item.path}
                            className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl font-semibold transition-all duration-300 group ${
                                isActive 
                                ? "bg-blue-600 text-white shadow-xl shadow-blue-600/20" 
                                : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                            }`}
                        >
                            <span className={`${isActive ? "text-white" : "text-slate-500 group-hover:text-blue-400"} transition-colors`}>
                                {item.icon}
                            </span>
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom Section (Optional: Logout) */}
            <div className="mt-auto pt-6 border-t border-slate-800/50">
                <button className="flex items-center gap-4 px-4 py-3 w-full text-slate-500 hover:text-rose-400 transition-colors font-semibold">
                    <LogOut size={20} />
                    Logout
                </button>
            </div>
        </aside>
    );
}