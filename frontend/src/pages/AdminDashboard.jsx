import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, XCircle, Users, Store, Shield, Activity, 
  LayoutDashboard, BarChart3, Package, LogOut, Menu, 
  ShoppingBag, TrendingUp, AlertTriangle, Box, BadgeCheck, DollarSign
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview'); 
  const [vendors, setVendors] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, activeVendors: 0, pendingVendors: 0 });
  const [revenue, setRevenue] = useState({ 
    totalPlatformSales: 0, 
    totalPlatformRevenue: 0, 
    totalOrders: 0, 
    monthlyData: [] 
  });
  const [inventory, setInventory] = useState([]);
  
  const [isTabLoading, setIsTabLoading] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, [activeTab]);

  const fetchDashboardData = async () => {
    setIsTabLoading(true);
    const token = localStorage.getItem('token');
    const config = { headers: { Authorization: `Bearer ${token}` } };

    try {
      if (activeTab === 'overview') {
        const [vendorsRes, statsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/admin/pending-vendors', config),
          axios.get('http://localhost:5000/api/admin/stats', config)
        ]);
        setVendors(vendorsRes.data || []);
        setStats(statsRes.data || { totalUsers: 0, activeVendors: 0, pendingVendors: 0 });
      } else if (activeTab === 'revenue') {
        const res = await axios.get('http://localhost:5000/api/admin/revenue', config);
        setRevenue(res.data || { totalPlatformSales: 0, totalPlatformRevenue: 0, totalOrders: 0, monthlyData: [] });
      } else if (activeTab === 'inventory') {
        const res = await axios.get('http://localhost:5000/api/admin/inventory', config);
        setInventory(res.data || []);
      }
    } catch (err) {
      console.error("Dashboard Fetch Error", err);
    }
    setIsTabLoading(false);
  };

  const handleApproval = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/approve-vendor/${id}`, { status }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      fetchDashboardData();
    } catch (err) {
      alert("Action failed. Check if backend routes are mounted.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/'); 
    window.location.reload();
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden">
      {/* SIDEBAR NAVIGATION */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarCollapsed ? 90 : 280 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="h-full bg-slate-900 text-slate-400 flex flex-col border-r border-slate-800 z-50 shadow-2xl shrink-0"
      >
        <div className="p-6 flex items-center gap-4 border-b border-slate-800/50 min-h-[90px] overflow-hidden">
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-white transition-all duration-300 shrink-0 z-10"
          >
            <Menu size={22} />
          </button>

          <AnimatePresence>
            {!isSidebarCollapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0 }} 
                exit={{ opacity: 0, x: -20, transition: { duration: 0.1 } }}
                className="text-lg font-black tracking-widest text-white uppercase whitespace-nowrap"
              >
                Zenith<span className="text-indigo-500">.</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-4 overflow-y-auto no-scrollbar">
          <SidebarLink 
            icon={<LayoutDashboard size={24}/>} 
            label="Overview" 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')}
            collapsed={isSidebarCollapsed} 
          />
          <SidebarLink 
            icon={<BarChart3 size={24}/>} 
            label="Revenue" 
            active={activeTab === 'revenue'} 
            onClick={() => setActiveTab('revenue')}
            collapsed={isSidebarCollapsed} 
          />
          <SidebarLink 
            icon={<Package size={24}/>} 
            label="Inventory" 
            active={activeTab === 'inventory'} 
            onClick={() => setActiveTab('inventory')}
            collapsed={isSidebarCollapsed} 
          />
        </nav>

        <div className="p-4 space-y-2 border-t border-slate-800/50">
          <Link 
            to="/" 
            className="flex items-center gap-5 px-4 py-4 rounded-xl hover:bg-slate-800 text-indigo-400 transition-all group whitespace-nowrap"
          >
            <ShoppingBag size={24} className="shrink-0" />
            <AnimatePresence>
              {!isSidebarCollapsed && (
                <motion.span 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  className="text-[10px] font-bold uppercase tracking-[0.2em]"
                >
                  Switch to Shop
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-5 px-4 py-4 rounded-xl hover:bg-red-500/10 text-red-400 transition-all group whitespace-nowrap"
          >
            <LogOut size={24} className="shrink-0" />
            <AnimatePresence>
              {!isSidebarCollapsed && (
                <motion.span 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  className="text-[10px] font-bold uppercase tracking-[0.2em]"
                >
                  Sign Out
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 h-full overflow-y-auto px-12 py-10 bg-[#f8fafc]">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black tracking-tighter text-slate-900 uppercase">
              Eagle Eye <span className="text-indigo-600">{activeTab}</span>
            </h1>
            <p className="text-slate-500 text-[10px] font-bold tracking-[0.3em] uppercase mt-3 flex items-center gap-2">
              <Activity className="w-3 h-3 text-indigo-500" /> Platform Governance System
            </p>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {isTabLoading ? (
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="h-[50vh] flex flex-col items-center justify-center gap-4"
            >
              <div className="w-12 h-12 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin"></div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Syncing Data...</p>
            </motion.div>
          ) : (
            <>
              {activeTab === 'overview' && (
                <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <StatCard icon={<Users className="w-5 h-5 text-indigo-600"/>} label="Total Users" value={(stats?.totalUsers || 0).toLocaleString()} color="bg-indigo-50" />
                    <StatCard icon={<Store className="w-5 h-5 text-emerald-600"/>} label="Active Vendors" value={(stats?.activeVendors || 0).toLocaleString()} color="bg-emerald-50" />
                    <StatCard icon={<Shield className="w-5 h-5 text-amber-600"/>} label="Pending Approvals" value={stats?.pendingVendors || 0} color="bg-amber-50" />
                  </div>

                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden mb-10">
                    <div className="px-10 py-8 border-b border-slate-50 flex justify-between items-center">
                      <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-800">Merchant Directory & Requests</h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50/50">
                            <th className="px-10 py-5 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Merchant</th>
                            <th className="px-10 py-5 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Status</th>
                            <th className="px-10 py-5 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {vendors.map((vendor) => (
                            <tr key={vendor._id} className="hover:bg-slate-50/30 transition-all duration-300 group">
                              <td className="px-10 py-7">
                                <div className="flex items-center gap-4">
                                  <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white text-xs font-black">
                                    {vendor.name?.charAt(0) || "?"}
                                  </div>
                                  <div>
                                    <p className="text-sm font-black text-slate-800 uppercase tracking-tighter">{vendor.name}</p>
                                    <p className="text-[9px] text-indigo-500 font-bold uppercase">{vendor.storeName || "Profile Pending"}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-10 py-7">
                                {vendor.role === 'vendor' ? (
                                  <div className="flex items-center gap-2 text-emerald-600">
                                    <BadgeCheck size={14} />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Active</span>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-2 text-amber-500">
                                    <Activity size={14} className="animate-pulse" />
                                    <span className="text-[10px] font-black uppercase tracking-widest">Awaiting Review</span>
                                  </div>
                                )}
                              </td>
                              <td className="px-10 py-7 text-right">
                                <div className="flex justify-end gap-3">
                                  {vendor.role === 'pending_vendor' ? (
                                    <>
                                      <button onClick={() => handleApproval(vendor._id, 'approved')} className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white transition-all"><CheckCircle size={18}/></button>
                                      <button onClick={() => handleApproval(vendor._id, 'rejected')} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all"><XCircle size={18}/></button>
                                    </>
                                  ) : (
                                    <span className="text-[9px] font-bold text-slate-300 uppercase italic px-2">Onboarded</span>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'revenue' && (
                <motion.div key="revenue" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <StatCard icon={<TrendingUp className="w-5 h-5 text-indigo-600"/>} label="Total Platform Sales (Gross)" value={`$${(revenue?.totalPlatformSales || 0).toLocaleString()}`} color="bg-indigo-50" />
                    <StatCard icon={<DollarSign className="w-5 h-5 text-emerald-600"/>} label="Platform Earnings (15%)" value={`$${(revenue?.totalPlatformRevenue || 0).toLocaleString()}`} color="bg-emerald-50" />
                    <StatCard icon={<ShoppingBag className="w-5 h-5 text-purple-600"/>} label="Total Orders" value={revenue?.totalOrders || 0} color="bg-purple-50" />
                  </div>
                  
                  <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-10">Revenue Momentum</h3>
                    <div className="flex items-end gap-6 h-64">
                      {(revenue?.monthlyData || []).map((m, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-4">
                          <div className="relative w-full group">
                            <motion.div 
                              initial={{ height: 0 }} 
                              animate={{ height: `${(m.amount / (Math.max(...revenue.monthlyData.map(d => d.amount)) || 1)) * 200}px` }} 
                              className="w-full bg-slate-900 rounded-t-2xl group-hover:bg-indigo-600 transition-colors"
                            />
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[9px] font-black px-2 py-1 rounded">
                              ${(m.amount || 0).toLocaleString()}
                            </div>
                          </div>
                          <span className="text-[9px] font-black text-slate-400 tracking-widest">{m.month}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'inventory' && (
                <motion.div key="inventory" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl overflow-hidden">
                    <div className="px-10 py-8 border-b border-slate-50">
                      <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-slate-800">Global Product Catalog</h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-slate-50/50 text-[9px] font-black uppercase tracking-widest text-slate-400">
                            <th className="px-10 py-5">Product Name</th>
                            <th className="px-10 py-5">Merchant</th>
                            <th className="px-10 py-5">Stock Level</th>
                            <th className="px-10 py-5 text-right">Unit Price</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {inventory.map((item) => (
                            <tr key={item._id} className="hover:bg-slate-50/30 transition-all">
                              <td className="px-10 py-6">
                                <div className="flex items-center gap-3">
                                  <Box size={16} className="text-indigo-500" />
                                  <span className="text-xs font-black text-slate-800 uppercase">{item.name}</span>
                                </div>
                              </td>
                              <td className="px-10 py-6 text-[10px] font-bold text-slate-500 uppercase">
                                {item.vendor?.storeName || "Zenith Direct"}
                              </td>
                              <td className="px-10 py-6">
                                <div className="flex items-center gap-2">
                                  <div className={`w-2 h-2 rounded-full ${item.countInStock < 10 ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`} />
                                  <span className="text-xs font-black text-slate-800">{item.countInStock}</span>
                                  {item.countInStock < 10 && <AlertTriangle size={12} className="text-amber-500" />}
                                </div>
                              </td>
                              <td className="px-10 py-6 text-right font-black text-indigo-600 text-xs">
                                ${(item.price || 0).toLocaleString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const SidebarLink = ({ icon, label, active, onClick, collapsed }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-5 px-4 py-4 rounded-xl transition-all whitespace-nowrap overflow-hidden ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'hover:bg-slate-800 hover:text-white'}`}
  >
    <div className="shrink-0">{icon}</div>
    <AnimatePresence>
      {!collapsed && (
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[10px] font-bold uppercase tracking-[0.2em]">
          {label}
        </motion.span>
      )}
    </AnimatePresence>
  </button>
);

const StatCard = ({ icon, label, value, color }) => (
  <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
    <div className="flex items-center gap-5 mb-6">
      <div className={`p-4 ${color} rounded-2xl shrink-0`}>{icon}</div>
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{label}</span>
    </div>
    <div className="text-4xl font-black text-slate-900 tracking-tighter">{value}</div>
  </motion.div>
);

export default AdminDashboard;