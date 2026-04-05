import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Users, Store, Shield, Activity, CheckCircle, XCircle } from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';

const AdminOverview = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [data, setData] = useState({ vendors: [], stats: { totalUsers: 0, activeVendors: 0 } });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const config = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
      const [v, s] = await Promise.all([
        axios.get('http://localhost:5000/api/admin/pending-vendors', config),
        axios.get('http://localhost:5000/api/admin/stats', config)
      ]);
      setData({ vendors: v.data, stats: s.data });
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleApproval = async (id, status) => {
    await axios.put(`http://localhost:5000/api/admin/approve-vendor/${id}`, { status }, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    window.location.reload();
  };

  if (loading) return <div className="h-screen flex items-center justify-center font-black text-slate-400">LOADING OVERVIEW...</div>;

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      <AdminSidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      <main className="flex-1 overflow-y-auto px-12 py-10">
        <header className="mb-12">
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Eagle Eye <span className="text-indigo-600">Overview</span></h1>
          <p className="text-[10px] font-bold tracking-[0.3em] text-slate-500 uppercase mt-2 flex items-center gap-2"><Activity size={12}/> Governance Dashboard</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard icon={<Users className="text-indigo-600"/>} label="Total Users" value={data.stats.totalUsers} color="bg-indigo-50" />
          <StatCard icon={<Store className="text-emerald-600"/>} label="Active Vendors" value={data.stats.activeVendors} color="bg-emerald-50" />
          <StatCard icon={<Shield className="text-amber-600"/>} label="Pending" value={data.vendors.length} color="bg-amber-50" />
        </div>

        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
          <div className="px-10 py-8 border-b border-slate-50 font-black uppercase text-[12px]">Application Queue</div>
          <table className="w-full text-left">
            <tbody className="divide-y divide-slate-50">
              {data.vendors.map(v => (
                <tr key={v._id} className="group hover:bg-slate-50/50 transition-all">
                  <td className="px-10 py-7 font-black text-slate-800 uppercase text-xs">{v.name}</td>
                  <td className="px-10 py-7 text-[10px] text-slate-400 uppercase font-bold">{v.storeName}</td>
                  <td className="px-10 py-7 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                      <button onClick={() => handleApproval(v._id, 'approved')} className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white transition-all"><CheckCircle size={18}/></button>
                      <button onClick={() => handleApproval(v._id, 'rejected')} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all"><XCircle size={18}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => (
  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
    <div className="flex items-center gap-5 mb-4">
      <div className={`p-4 ${color} rounded-2xl`}>{icon}</div>
      <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{label}</span>
    </div>
    <div className="text-4xl font-black text-slate-900">{value}</div>
  </div>
);

export default AdminOverview;