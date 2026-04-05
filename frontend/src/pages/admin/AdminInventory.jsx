import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, AlertTriangle, Box, Search } from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';

const AdminInventory = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    const fetchInventory = async () => {
      const res = await axios.get('http://localhost:5000/api/admin/inventory', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setInventory(res.data);
    };
    fetchInventory();
  }, []);

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      <AdminSidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      <main className="flex-1 overflow-y-auto px-12 py-10">
        <header className="mb-12 flex justify-between items-center">
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Global <span className="text-indigo-600">Stock</span></h1>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="SEARCH CATALOG..." className="pl-12 pr-6 py-3 bg-white border border-slate-100 rounded-full text-[10px] font-black tracking-widest focus:outline-none focus:ring-2 ring-indigo-500/20 w-80 shadow-sm" />
          </div>
        </header>

        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[9px] font-black uppercase text-slate-400 tracking-widest">
                <th className="px-10 py-6">Product & ID</th>
                <th className="px-10 py-6">Vendor Hub</th>
                <th className="px-10 py-6">Stock Availability</th>
                <th className="px-10 py-6 text-right">MSRP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {inventory.map(item => (
                <tr key={item._id} className="hover:bg-slate-50/50 transition-all group">
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-indigo-500 group-hover:bg-indigo-600 group-hover:text-white transition-all"><Box size={20}/></div>
                      <div>
                        <p className="text-xs font-black text-slate-800 uppercase">{item.name}</p>
                        <p className="text-[8px] text-slate-300 font-mono uppercase">{item._id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6 text-[10px] font-bold text-slate-500 uppercase">{item.vendor?.storeName || "ZENITH DIRECT"}</td>
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-black ${item.countInStock < 10 ? 'text-red-500' : 'text-slate-800'}`}>{item.countInStock} UNITS</span>
                      {item.countInStock < 10 && <AlertTriangle size={14} className="text-amber-500 animate-pulse" />}
                    </div>
                  </td>
                  <td className="px-10 py-6 text-right font-black text-slate-900 text-xs">${item.price.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default AdminInventory;