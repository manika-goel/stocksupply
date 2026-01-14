"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
    const pathname = usePathname();

    const menuItems = [
        { name: 'Dashboard', path: '/', icon: '📊' },
        { name: 'Products', path: '/products', icon: '📦' },
        { name: 'Suppliers', path: '/suppliers', icon: '🤝' },
    ];

    return (
        <div className="w-64 bg-gray-900 text-white min-h-screen p-4 fixed left-0 top-0">
        <div className="text-2xl font-bold mb-10 p-2 border-b border-gray-700">
            📦 Inventory Pro
        </div>
        <nav className="space-y-2">
            {menuItems.map((item) => (
            <Link
                key={item.path}
                href={item.path}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                pathname === item.path ? 'bg-blue-600' : 'hover:bg-gray-800'
                }`}
            >
                <span>{item.icon}</span>
                <span>{item.name}</span>
            </Link>
            ))}
        </nav>
        </div>
    );
    }