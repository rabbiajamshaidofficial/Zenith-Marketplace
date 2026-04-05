import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, BarChart3, Package, LogOut, Menu, ShoppingBag 
} from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const AdminSidebar = ({ isCollapsed, setIsCollapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/'); 
    window.location.reload();
  };

  const menuItems = [
    { icon: <LayoutDashboard size={24}/>, label: "Overview", path: "/admin/dashboard" },
    { icon: <BarChart3 size={24}/>, label: "Revenue", path: "/admin/revenue" },
    { icon: <Package size={24}/>, label: "Inventory", path: "/admin/inventory" },
  ];

  return (
    <motion.aside 
      animate={{ width: isCollapsed ? 90 : 280 }}
      className="h-full bg-slate-900 text-slate-400 flex flex-col border-r border-slate-800 z-50 shadow-2xl shrink-0"
    >
      <div className="p-6 flex items-center gap-4 border-b border-slate-800/50 min-h-[90px]">
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-white transition-all"
        >
          <Menu size={22} />
        </button>
        {!isCollapsed && (
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-lg font-black tracking-widest text-white uppercase">
            Zenith<span className="text-indigo-500">.</span>
          </motion.span>
        )}
      </div>

      <nav className="flex-1 px-4 py-8 space-y-4">
        {menuItems.map((item) => (
          <Link 
            key={item.path}
            to={item.path}
            className={`w-full flex items-center gap-5 px-4 py-4 rounded-xl transition-all ${
              location.pathname === item.path ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <div className="shrink-0">{item.icon}</div>
            {!isCollapsed && <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{item.label}</span>}
          </Link>
        ))}
      </nav>

      <div className="p-4 space-y-2 border-t border-slate-800/50">
        <Link to="/" className="flex items-center gap-5 px-4 py-4 rounded-xl hover:bg-slate-800 text-indigo-400 group">
          <ShoppingBag size={24} />
          {!isCollapsed && <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Shop</span>}
        </Link>
        <button onClick={handleLogout} className="w-full flex items-center gap-5 px-4 py-4 rounded-xl hover:bg-red-500/10 text-red-400 transition-all">
          <LogOut size={24} />
          {!isCollapsed && <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Sign Out</span>}
        </button>
      </div>
    </motion.aside>
  );
};

export default AdminSidebar;