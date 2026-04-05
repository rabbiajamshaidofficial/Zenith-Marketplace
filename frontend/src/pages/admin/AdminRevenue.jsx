import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { TrendingUp, ShoppingBag, PieChart } from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';

const AdminRevenue = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchRevenue = async () => {
      const res = await axios.get('http://localhost:5000/api/admin/revenue', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setData(res.data);
    };
    fetchRevenue();
  }, []);

  if (!data) return <div className="h-screen flex items-center justify-center font-black text-slate-400 uppercase">Syncing Revenue...</div>;

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      <AdminSidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      <main className="flex-1 overflow-y-auto px-12 py-10">
        <header className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Financial <span className="text-indigo-600">Intelligence</span></h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
             <ShoppingBag className="text-slate-400 mb-4" size={24} />
             <p className="text-[9px] font-black uppercase text-slate-400 mb-2">Total Platform Sales</p>
             <h2 className="text-3xl font-black text-slate-900">${data.totalPlatformSales.toLocaleString()}</h2>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 ring-2 ring-indigo-500/20">
             <TrendingUp className="text-indigo-600 mb-4" size={24} />
             <p className="text-[9px] font-black uppercase text-indigo-500 mb-2">Net Platform Revenue (15%)</p>
             <h2 className="text-3xl font-black text-slate-900">${data.totalPlatformRevenue.toLocaleString()}</h2>
          </div>
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
             <PieChart className="text-purple-600 mb-4" size={24} />
             <p className="text-[9px] font-black uppercase text-slate-400 mb-2">Order Volume</p>
             <h2 className="text-3xl font-black text-slate-900">{data.totalOrders}</h2>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-10">Profit Velocity</h3>
          <div className="flex items-end gap-8 h-64">
            {data.monthlyData.map((m, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-4">
                <motion.div 
                  initial={{ height: 0 }} 
                  animate={{ height: `${(m.amount / (data.totalPlatformRevenue || 1)) * 200}px` }}
                  className="w-full bg-slate-900 rounded-t-2xl hover:bg-indigo-600 transition-colors cursor-pointer"
                />
                <span className="text-[9px] font-black text-slate-400">{m.month}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminRevenue;