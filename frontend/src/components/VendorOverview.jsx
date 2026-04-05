import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Package, ShoppingCart, Clock, TrendingUp } from 'lucide-react';
import axios from 'axios';

const VendorOverview = () => {
  const [stats, setStats] = useState({ sales: 0, revenue: 0, products: 0, orders: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const savedUser = localStorage.getItem('user');
        if (!savedUser) return;
        
        const user = JSON.parse(savedUser);
        const vendorId = user.id || user._id;

        // Fetching data from the specific inventory and vendor-order endpoints
        const [inventoryRes, ordersRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/products/my_inventory`, { 
            headers: { Authorization: `Bearer ${token}` } 
          }),
          axios.get(`http://localhost:5000/api/orders/vendor/${vendorId}`, { 
            headers: { Authorization: `Bearer ${token}` } 
          })
        ]);

        const inventory = inventoryRes.data;
        const allVendorOrders = ordersRes.data;

        // Calculate Vendor-Specific Stats
        let totalSales = 0;
        const processedOrders = allVendorOrders.map(order => {
          // Filter only items belonging to this vendor
          const myItems = order.items.filter(item => 
            (item.vendor === vendorId || item.vendorId === vendorId)
          );
          
          const vendorSubtotal = myItems.reduce((acc, item) => 
            acc + (item.price * item.quantity), 0
          );
          
          totalSales += vendorSubtotal;

          return {
            ...order,
            vendorSubtotal,
            displayStatus: myItems[0]?.status || 'Processing'
          };
        });

        setStats({
          sales: totalSales, // Total amount users paid
          revenue: totalSales * 0.85, // 85% goes to vendor
          products: inventory.length,
          orders: processedOrders.length
        });

        // Set the 5 most recent orders for the table
        setRecentOrders(processedOrders.slice(0, 5));

      } catch (err) {
        console.error("Dashboard Fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-600/20 border-t-indigo-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      {/* STATS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <VendorStat 
          icon={<ShoppingCart size={20}/>} 
          label="Total Sales" 
          value={`$${stats.sales.toLocaleString()}`} 
          color="blue" 
        />
        <VendorStat 
          icon={<DollarSign size={20}/>} 
          label="Your Revenue (85%)" 
          value={`$${stats.revenue.toLocaleString()}`} 
          color="indigo" 
        />
        <VendorStat 
          icon={<Package size={20}/>} 
          label="Products" 
          value={stats.products} 
          color="slate" 
        />
        <VendorStat 
          icon={<TrendingUp size={20}/>} 
          label="Orders" 
          value={stats.orders} 
          color="emerald" 
        />
      </div>
      
      {/* RECENT ORDERS TABLE */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Recent Orders</h3>
            <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">Transaction History</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-5 text-[9px] font-black uppercase tracking-widest text-slate-400">Order ID</th>
                <th className="px-8 py-5 text-[9px] font-black uppercase tracking-widest text-slate-400">Customer</th>
                <th className="px-8 py-5 text-[9px] font-black uppercase tracking-widest text-slate-400">Amount (Gross)</th>
                <th className="px-8 py-5 text-[9px] font-black uppercase tracking-widest text-slate-400 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recentOrders.length > 0 ? recentOrders.map((order) => (
                <tr key={order._id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-8 py-6 font-bold text-slate-900 text-xs">
                    #{order._id.slice(-6).toUpperCase()}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-900 uppercase tracking-tight">
                        {order.customerName || order.userEmail?.split('@')[0]}
                      </span>
                      <span className="text-[9px] font-bold text-slate-400 flex items-center gap-1">
                        <Clock size={10}/> {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-6 font-black text-slate-900 text-xs">
                    ${order.vendorSubtotal.toFixed(2)}
                  </td>
                  <td className="px-8 py-6 text-right">
                    <span className={`px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                      order.displayStatus === 'Delivered' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                      order.displayStatus === 'Shipped' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                      'bg-amber-50 text-amber-600 border-amber-100'
                    }`}>
                      {order.displayStatus}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="4" className="px-8 py-10 text-center text-slate-400 text-[10px] font-black uppercase tracking-widest">
                    No recent transactions
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

const VendorStat = ({ icon, label, value, color }) => {
  const colors = {
    indigo: 'bg-indigo-50 text-indigo-600',
    slate: 'bg-slate-50 text-slate-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600'
  };

  return (
    <motion.div whileHover={{ y: -5, scale: 1.02 }} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
      <div className="flex items-start justify-between mb-6">
        <div className={`p-4 ${colors[color]} rounded-2xl shrink-0`}>{icon}</div>
        <div className="text-right ml-4">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 block leading-tight">
                {label}
            </span>
        </div>
      </div>
      <div className="text-3xl font-black text-slate-900 tracking-tighter">{value}</div>
    </motion.div>
  );
};

export default VendorOverview;