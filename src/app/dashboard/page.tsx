"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/PageHeader";

interface DashboardStats {
  totalItems: number;
  totalValue: number;
  lowStockCount: number;
  categories: string[];
  categoryCount: number;
  totalSuppliers: number;
}

// Low Stock item ke liye interface
interface LowStockItem {
  _id: string;
  name: string;
  stock: number;
  supplier?: { name: string };
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [lowStock, setLowStock] = useState<LowStockItem[]>([]); // 🔥 Naya State
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // 1. Stats fetch karein
        const statsRes = await fetch("/api/dashboard/stats");
        const statsData = await statsRes.json();
        setStats(statsData);

        // 2. 🔥 Low stock products fetch karein
        const lowStockRes = await fetch("/api/dashboard/low-stock");
        const lowStockData = await lowStockRes.json();
        console.log("List data:", lowStockData);
        setLowStock(lowStockData);

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="p-6 text-gray-500">Loading Dashboard Data...</div>;

  return (
    <div className="p-6">
      <PageHeader title="Dashboard" subtitle="Overview of your inventory performance." />

      {/* Stats Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Products</p>
          <h3 className="text-2xl font-bold mt-2">{stats?.totalItems}</h3>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Inventory Value</p>
          <h3 className="text-2xl font-bold mt-2 text-blue-600">
            {stats ? new Intl.NumberFormat('en-IN', {
              style: 'currency',
              currency: 'INR',
              maximumFractionDigits: 0
            }).format(stats.totalValue) : "₹0"}
          </h3>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Low Stock Items</p>
          <h3 className={`text-2xl font-bold mt-2 ${stats?.lowStockCount ? 'text-red-600' : 'text-green-600'}`}>
            {stats?.lowStockCount}
          </h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 font-medium">Total Suppliers</p>
          <h3 className="text-2xl font-bold mt-1">{stats?.totalSuppliers}</h3>
        </div>
      </div>

      {/* Detected Categories */}
      <div className="mt-8 bg-white p-6 rounded-xl border border-gray-200">
        <h4 className="font-semibold text-gray-800 mb-4">Detected Categories</h4>
        <div className="flex flex-wrap gap-2">
          {stats?.categories.map((cat) => (
            <span key={cat} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm border border-gray-200">
              {cat}
            </span>
          ))}
        </div>
      </div>

      {/* 🔥 Naya Table: Low Stock Alerts Section */}
      <div className="mt-8 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
            ⚠️ Low Stock Alerts
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
              <tr>
                <th className="p-4 font-semibold">Product Name</th>
                <th className="p-4 font-semibold">Supplier</th>
                <th className="p-4 font-semibold text-center">In Stock</th>
                <th className="p-4 font-semibold">Action Required</th>
              </tr>
            </thead>
            <tbody>
              {lowStock.length > 0 ? (
                lowStock.map((item) => (
                  <tr key={item._id} className="border-t border-gray-100 hover:bg-red-50/30 transition-colors">
                    <td className="p-4 font-medium text-gray-900">{item.name}</td>
                    <td className="p-4 text-gray-600">{item.supplier && typeof item.supplier === 'object' 
                    ? item.supplier.name 
                    : 'No Supplier'}</td>
                    <td className="p-4 font-bold text-red-600 text-center">{item.stock}</td>
                    <td className="p-4">
                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                        Re-Order Now
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="p-10 text-center text-gray-400">
                    <p className="text-lg">✅ All items are well-stocked!</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}