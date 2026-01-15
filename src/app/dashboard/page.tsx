"use client";

import { useState, useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import StatsCard from '@/components/StatsCard'; 
import InventoryChart from "@/components/InventoryChart";
import { AlertCircle, ArrowUpRight, LayoutGrid, Zap } from "lucide-react";

// Types remains same...
interface DashboardStats {
  totalItems: number;
  totalValue: number;
  lowStockCount: number;
  categories: string[];
  categoryCount: number;
  totalSuppliers: number;
}

interface LowStockItem {
  _id: string;
  name: string;
  stock: number;
  supplier?: { name: string };
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [lowStock, setLowStock] = useState<LowStockItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsRes, lowStockRes] = await Promise.all([
          fetch("/api/dashboard/stats"),
          fetch("/api/dashboard/low-stock")
        ]);
        
        const statsData = await statsRes.json();
        const lowStockData = await lowStockRes.json();
        
        setStats(statsData);
        setLowStock(lowStockData);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] gap-4">
        <div className="relative">
          <div className="w-12 h-12 border-4 border-slate-100 rounded-full"></div>
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0"></div>
        </div>
        <p className="text-slate-500 font-medium animate-pulse">Syncing Inventory Data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <PageHeader 
          title="Inventory Overview" 
          subtitle="Real-time insights and stock health at a glance." 
        />
        <div className="flex items-center gap-3 bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm">
           <button className="px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold shadow-lg shadow-slate-200 active:scale-95 transition-all">
             Generate Report
           </button>
        </div>
      </div>

      {/* ✅ Premium Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Products" 
          value={stats?.totalItems || 0} 
          icon={<LayoutGrid size={22} />} 
          color="bg-blue-600" 
          trend="+4.5%"
        />
        <StatsCard 
          title="Inventory Value" 
          value={new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
          }).format(stats?.totalValue || 0)} 
          icon="💰" 
          color="bg-emerald-500" 
          trend="+12%"
        />
        <StatsCard 
          title="Low Stock" 
          value={stats?.lowStockCount || 0} 
          icon={<AlertCircle size={22} />} 
          color="bg-rose-500" 
          trend="Risk"
        />
        <StatsCard 
          title="Suppliers" 
          value={stats?.totalSuppliers || 0} 
          icon="🤝" 
          color="bg-indigo-600" 
          trend="Active"
        />
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 🔥 Low Stock Alerts (Modern Table) */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-[2.5rem] shadow-xl shadow-slate-100/50 overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                <span className="p-2 bg-rose-50 text-rose-500 rounded-lg"><Zap size={18} fill="currentColor" /></span>
                Critical Stock Alerts
              </h3>
              <p className="text-slate-400 text-xs mt-1">Items that need immediate restocking.</p>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest bg-rose-50 text-rose-600 px-3 py-1.5 rounded-full border border-rose-100 animate-pulse">
              {lowStock.length} Alerts
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-[0.15em] font-black">
                <tr>
                  <th className="px-8 py-4">Item Name</th>
                  <th className="px-8 py-4">Supplier</th>
                  <th className="px-8 py-4 text-center">Stock Level</th>
                  <th className="px-8 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {lowStock.length > 0 ? (
                  lowStock.map((item) => (
                    <tr key={item._id} className="hover:bg-slate-50/80 transition-all group">
                      <td className="px-8 py-5">
                        <p className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{item.name}</p>
                        <p className="text-[10px] text-slate-400 font-mono">#{item._id.slice(-6).toUpperCase()}</p>
                      </td>
                      <td className="px-8 py-5 text-sm font-medium text-slate-500">
                        {item.supplier?.name || 'Unassigned'}
                      </td>
                      <td className="px-8 py-5 text-center">
                        <div className="inline-flex items-center justify-center w-12 h-8 bg-rose-50 text-rose-600 rounded-xl font-black text-sm border border-rose-100">
                          {item.stock}
                        </div>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 bg-blue-50/50 hover:bg-blue-50 px-4 py-2 rounded-xl transition-all active:scale-95">
                          Order <ArrowUpRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-20 text-center">
                      <div className="flex flex-col items-center opacity-30">
                        <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-4 italic font-black text-2xl">✓</div>
                        <p className="text-slate-900 font-bold">Inventory is optimized!</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* 🏷️ Categories & Trends */}
        <div className="space-y-8">
          {/* Categories Card */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl shadow-slate-200 h-fit">
            <h4 className="font-bold text-lg mb-6 flex items-center gap-2">
              <span className="text-blue-400 font-black">#</span> Categories
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {stats?.categories.map((cat) => (
                <span 
                  key={cat} 
                  className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border border-white/5"
                >
                  {cat}
                </span>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
               <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Total Types</p>
                    <p className="text-3xl font-black">{stats?.categoryCount}</p>
                  </div>
                  <div className="text-xs font-bold text-blue-400 bg-blue-400/10 px-3 py-1.5 rounded-lg border border-blue-400/20">
                    Diverse Stock
                  </div>
               </div>
            </div>
          </div>

          {/* Quick Support Card */}
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[2.5rem] p-8 text-white shadow-xl">
             <h4 className="font-bold text-lg mb-2">Need Help?</h4>
             <p className="text-white/70 text-sm mb-6 leading-relaxed text-balance">Contact our procurement team for bulk order discounts.</p>
             <button className="w-full py-3 bg-white text-indigo-600 rounded-2xl font-black text-sm shadow-lg hover:shadow-xl transition-all">
                Contact Admin
             </button>
          </div>
        </div>
      </div>

      {/* Full Width Chart */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-100/50">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h3 className="font-black text-slate-900 text-xl tracking-tight">Financial Performance</h3>
            <p className="text-slate-400 text-xs">Tracking inventory value over time</p>
          </div>
          <div className="flex gap-2">
            {['1M', '6M', '1Y'].map((t) => (
              <button key={t} className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${t === '6M' ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="h-[350px] w-full">
          <InventoryChart />
        </div>
      </div>
    </div>
  );
}