import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, Package, ShoppingCart, DollarSign, 
  Menu, LogOut, ShoppingBag, PlusCircle, Lock, TrendingUp,
  ArrowUpRight, Clock
} from 'lucide-react';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import axios from 'axios';

const VendorDashboard = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user'));

  const isApproved = user?.role === 'vendor';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
    window.location.reload();
  };

  if (!isApproved) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white rounded-[2.5rem] p-12 shadow-2xl shadow-slate-200/50 text-center border border-slate-100"
        >
          <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
            <Lock size={32} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Console <span className="text-indigo-600">Locked</span></h2>
          <p className="text-slate-500 text-sm mt-4 font-medium leading-relaxed">
            Your merchant credentials are valid, but your access is restricted until the <span className="text-slate-900 font-bold">Zenith Governance Team</span> completes their review.
          </p>
          <Link to="/" className="mt-8 inline-block py-4 px-8 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-indigo-600 transition-all duration-300">
            Return to Marketplace
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden font-sans">
      {/* SIDEBAR */}
      <motion.aside 
        animate={{ width: isSidebarCollapsed ? 100 : 300 }}
        className="h-full bg-[#0f172a] text-slate-400 flex flex-col z-50 shadow-2xl shrink-0"
      >
        <div className="p-8 flex items-center gap-4 min-h-[110px] overflow-hidden border-b border-slate-800/30">
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-3 rounded-2xl bg-slate-800 hover:bg-indigo-600 text-white transition-all duration-300 shrink-0 shadow-lg shadow-black/20"
          >
            <Menu size={20} />
          </button>
          {!isSidebarCollapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col">
              <span className="text-lg font-black tracking-widest text-white uppercase leading-none">Zenith</span>
              <span className="text-[10px] font-bold tracking-[0.3em] text-indigo-400 uppercase mt-1">Merchant</span>
            </motion.div>
          )}
        </div>

        <nav className="flex-1 px-6 py-8 space-y-2 overflow-y-auto custom-scrollbar no-scrollbar">
          <VendorSidebarLink 
            onClick={() => navigate('/vendor/dashboard')} 
            icon={<LayoutDashboard size={22}/>} 
            label="Overview" 
            active={location.pathname === '/vendor/dashboard' || location.pathname === '/vendor'} 
            collapsed={isSidebarCollapsed} 
          />
          <VendorSidebarLink 
            onClick={() => navigate('/vendor/add-product')} 
            icon={<PlusCircle size={22}/>} 
            label="Add Product" 
            active={location.pathname === '/vendor/add-product'}
            collapsed={isSidebarCollapsed} 
          />
          <VendorSidebarLink 
            onClick={() => navigate('/vendor/inventory')} 
            icon={<Package size={22}/>} 
            label="Inventory" 
            active={location.pathname === '/vendor/inventory'}
            collapsed={isSidebarCollapsed} 
          />
          <VendorSidebarLink 
            onClick={() => navigate('/vendor/orders')} 
            icon={<ShoppingCart size={22}/>} 
            label="Orders" 
            active={location.pathname === '/vendor/orders'}
            collapsed={isSidebarCollapsed} 
          />
          <VendorSidebarLink 
            onClick={() => navigate('/vendor/analytics')} 
            icon={<TrendingUp size={22}/>} 
            label="Analytics" 
            active={location.pathname === '/vendor/analytics'}
            collapsed={isSidebarCollapsed} 
          />
        </nav>

        <div className="p-6 space-y-2 border-t border-slate-800/30 bg-slate-900/50">
          <Link to="/" className="flex items-center gap-5 px-5 py-4 rounded-2xl hover:bg-indigo-500/10 text-indigo-400 transition-all group">
            <ShoppingBag size={22} className="shrink-0" />
            {!isSidebarCollapsed && <span className="text-[10px] font-black uppercase tracking-[0.2em]">Live Shop</span>}
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-5 px-5 py-4 rounded-2xl hover:bg-red-500/10 text-red-400 transition-all group">
            <LogOut size={22} className="shrink-0" />
            {!isSidebarCollapsed && <span className="text-[10px] font-black uppercase tracking-[0.2em]">Sign Out</span>}
          </button>
        </div>
      </motion.aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 h-full overflow-y-auto bg-[#f8fafc] px-12 py-8">
        <header className="mb-10 flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black tracking-tighter text-slate-900 uppercase leading-none">
              <span className="font-bold">Merchant</span> <span className="text-indigo-600">Console</span>
            </h1>
            <div className="flex items-center gap-3 mt-3">
              <span className="h-[2px] w-10 bg-indigo-600 rounded-full"></span>
              <p className="text-slate-400 text-[9px] font-black tracking-[0.4em] uppercase">Control Center v3.0</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 bg-white p-2 pr-5 rounded-[2rem] border border-slate-100 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black text-sm">
              {user?.name?.charAt(0) || 'M'}
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] font-black uppercase tracking-widest text-slate-900">{user?.name || 'Merchant'}</span>
              <span className="text-[8px] font-bold uppercase tracking-widest text-emerald-500">Verified Seller</span>
            </div>
          </div>
        </header>

        <div className="min-h-full">
            <Outlet />
        </div>
      </div>
    </div>
  );
};

const VendorSidebarLink = ({ icon, label, active, collapsed, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-5 px-5 py-4 rounded-2xl transition-all duration-300 relative group ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'hover:bg-slate-800 hover:text-white'}`}
  >
    <div className="shrink-0">{icon}</div>
    {!collapsed && <span className="text-[10px] font-black uppercase tracking-[0.2em]">{label}</span>}
    {active && !collapsed && <motion.div layoutId="activePill" className="absolute right-4 w-1.5 h-1.5 rounded-full bg-white" />}
  </button>
);

export default VendorDashboard;