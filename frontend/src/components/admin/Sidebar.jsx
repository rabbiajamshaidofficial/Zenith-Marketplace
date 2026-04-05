import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  BarChart3, 
  Package, 
  UserCircle, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  ShoppingBag
} from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/admin/dashboard' },
    { icon: BarChart3, label: 'Revenue', path: '/admin/revenue' },
    { icon: Package, label: 'Inventory', path: '/admin/inventory' },
  ];

  return (
    <motion.div 
      animate={{ width: isCollapsed ? 80 : 280 }}
      className="h-screen bg-slate-900 text-slate-300 flex flex-col sticky top-0 left-0 z-[110] transition-all duration-300 ease-in-out border-r border-slate-800"
    >
      {/* Header / Logo */}
      <div className="p-6 flex items-center justify-between">
        <AnimatePresence>
          {!isCollapsed && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-lg font-black tracking-widest text-white uppercase"
            >
              Zenith<span className="text-indigo-500">.</span>
            </motion.div>
          )}
        </AnimatePresence>
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 transition-colors"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.label} 
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all group ${
                isActive 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'} />
              {!isCollapsed && (
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{item.label}</span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="p-4 space-y-2 border-t border-slate-800">
        <Link 
          to="/" 
          className="flex items-center gap-4 px-4 py-3.5 rounded-xl hover:bg-slate-800 hover:text-white transition-all group text-indigo-400"
        >
          <ShoppingBag size={20} />
          {!isCollapsed && (
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Switch to Shop</span>
          )}
        </Link>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl hover:bg-red-500/10 text-red-400 transition-all group"
        >
          <LogOut size={20} />
          {!isCollapsed && (
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Sign Out</span>
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;``