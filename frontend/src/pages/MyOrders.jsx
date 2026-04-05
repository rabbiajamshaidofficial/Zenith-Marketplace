import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, ChevronRight, Clock, ShoppingBag, MapPin, ChevronDown, CheckCircle2, Truck, Box } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      const savedUser = localStorage.getItem('user');
      if (!savedUser) return;
      const user = JSON.parse(savedUser);

      try {
        const response = await fetch(`http://localhost:5000/api/orders/user/${user.email}`);
        const data = await response.json();
        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'shipped': return 'text-blue-600 bg-blue-50 border-blue-100';
      case 'processing': return 'text-amber-600 bg-amber-50 border-amber-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter mb-4">
              My <span className="text-indigo-600">Acquisitions</span>
            </h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] border-l-2 border-indigo-600 pl-4">
              The Archive of Your Premium Selections
            </p>
          </motion.div>
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{orders.length} Total Orders</p>
          </div>
        </header>

        {orders.length === 0 ? (
          <div className="bg-white rounded-[3rem] p-20 text-center border border-slate-100 shadow-sm">
            <ShoppingBag className="mx-auto text-indigo-600 mb-6" size={40} />
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em] mb-6">Your collection is empty</h3>
            <Link to="/" className="inline-flex items-center gap-3 px-12 py-5 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
              Start Curating
            </Link>
          </div>
        ) : (
          <div className="grid gap-8">
            {orders.map((order, index) => (
              <motion.div 
                key={order._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden"
              >
                <div className="p-8 md:p-10">
                  <div className="flex flex-col lg:flex-row justify-between gap-10">
                    <div className="flex-1 space-y-6">
                      <div className="flex flex-wrap items-center gap-4">
                        <span className="text-[11px] font-black text-white bg-slate-900 px-4 py-1.5 rounded-full tracking-widest">
                          #{order._id.slice(-8).toUpperCase()}
                        </span>
                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${getStatusStyle(order.status)}`}>
                          Order Total: {order.status || 'Processing'}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
                        <div>
                          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">Order Date</p>
                          <p className="text-[11px] font-extrabold text-slate-900 flex items-center gap-2">
                            <Clock size={12} className="text-indigo-500" />
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">Delivery to</p>
                          <p className="text-[11px] font-extrabold text-slate-900 truncate flex items-center gap-2">
                            <MapPin size={12} className="text-indigo-500" />
                            {order.shippingAddress?.city}
                          </p>
                        </div>
                        <div>
                          <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2">Investment</p>
                          <p className="text-xl font-black text-slate-900 tracking-tighter">${order.totalAmount.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center lg:pl-10 lg:border-l lg:border-slate-50">
                      <button 
                        onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                        className="flex items-center gap-3 px-6 py-3 bg-slate-900 text-white rounded-full text-[9px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all"
                      >
                        {expandedOrder === order._id ? 'Close Items' : 'Track Items'}
                        <ChevronDown size={14} className={`transition-transform ${expandedOrder === order._id ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Detailed Breakdown */}
                  <AnimatePresence>
                    {expandedOrder === order._id && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-10 pt-10 border-t border-slate-100 space-y-6">
                          <p className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] mb-4">Shipment Breakdown</p>
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-slate-50 rounded-3xl gap-6 border border-slate-100/50">
                              <div className="flex items-center gap-6">
                                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white shadow-sm border border-slate-200">
                                  <img src={item.image} className="w-full h-full object-cover" alt="" />
                                </div>
                                <div>
                                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-tight">{item.name}</h4>
                                  <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">Vendor: {item.vendor?.slice(-6).toUpperCase() || 'Official'}</p>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-8">
                                <div className="text-center md:text-right">
                                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Item Status</p>
                                  <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase border flex items-center gap-2 ${getStatusStyle(item.status)}`}>
                                    {item.status === 'Delivered' ? <CheckCircle2 size={10}/> : item.status === 'Shipped' ? <Truck size={10}/> : <Box size={10}/>}
                                    {item.status || 'Processing'}
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Amount</p>
                                  <p className="text-xs font-black text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Quick Strip Thumbnails (visible when collapsed) */}
                  {!expandedOrder && (
                    <div className="mt-10 pt-8 border-t border-slate-50 flex items-center gap-4 overflow-x-auto no-scrollbar">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="w-12 h-12 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 flex-shrink-0">
                          <img src={item.image} className="w-full h-full object-cover opacity-60" alt="" />
                        </div>
                      ))}
                      <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest ml-2">Click Details to Track Individual Items</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;