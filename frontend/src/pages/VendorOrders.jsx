import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Truck, CheckCircle, Clock, MapPin, ExternalLink, RefreshCw } from 'lucide-react';

const VendorOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vendorId, setVendorId] = useState(null);
  const [updating, setUpdating] = useState(null);

  const fetchVendorOrders = async () => {
    try {
      const savedUser = localStorage.getItem('user');
      if (!savedUser) {
        setLoading(false);
        return;
      }
      const user = JSON.parse(savedUser);
      const actualId = user.id || user._id;
      if (!actualId) {
        setLoading(false);
        return;
      }
      setVendorId(actualId);

      const response = await fetch(`http://localhost:5000/api/orders/vendor/${actualId}`);
      if (!response.ok) throw new Error("Fetch failed");
      
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error("Vendor Order Fetch Error:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendorOrders();
  }, []);

  const handleUpdateStatus = async (orderId, newStatus) => {
    setUpdating(orderId);
    try {
      const response = await fetch(`http://localhost:5000/api/orders/update-status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          vendorId,
          status: newStatus
        })
      });

      if (response.ok) {
        // Refresh data to show updated status
        await fetchVendorOrders();
      } else {
        alert("Failed to update status");
      }
    } catch (error) {
      console.error("Update Error:", error);
    } finally {
      setUpdating(null);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fcfcfd] pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
              Fulfillment <span className="text-emerald-600">Center</span>
            </h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mt-2">
              Manage your incoming acquisitions and logistics
            </p>
          </div>
          <button onClick={fetchVendorOrders} className="p-3 bg-white border border-slate-100 rounded-full hover:bg-slate-50 transition-colors">
            <RefreshCw size={14} className={updating ? "animate-spin" : ""} />
          </button>
        </header>

        {orders.length === 0 ? (
          <div className="bg-white rounded-[2rem] p-20 text-center border border-slate-100 shadow-sm">
            <Package className="mx-auto text-slate-200 mb-6" size={48} />
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No pending shipments</p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const myItems = order.items?.filter(item => 
                (item.vendor === vendorId || item.vendorId === vendorId)
              ) || [];

              const vendorSubtotal = myItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
              // Check status of the first item belonging to this vendor
              const currentStatus = myItems[0]?.status || 'Processing';

              if (myItems.length === 0) return null;

              return (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={order._id}
                  className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="p-8 flex flex-col lg:flex-row justify-between gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border ${
                          currentStatus === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                          currentStatus === 'Shipped' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                          'bg-amber-50 text-amber-700 border-amber-100'
                        }`}>
                          {currentStatus}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          ID: {order._id.slice(-8).toUpperCase()}
                        </span>
                      </div>
                      
                      <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight mb-1 flex items-center gap-2">
                        Customer: <span className="text-indigo-600">{order.customerName || order.userEmail?.split('@')[0]}</span>
                      </h3>
                      
                      <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                         <span className="flex items-center gap-1"><Clock size={12}/> {new Date(order.createdAt).toLocaleDateString()}</span>
                         <span className="flex items-center gap-1"><MapPin size={12}/> {order.shippingAddress?.city}</span>
                      </div>
                    </div>

                    <div className="flex-[2] bg-slate-50/50 rounded-2xl p-6 border border-slate-100">
                      <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-4">Your Products in this shipment</p>
                      <div className="space-y-4">
                        {myItems.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <img src={item.image} className="w-10 h-10 rounded-lg object-cover border border-white shadow-sm" alt="" />
                              <div>
                                <p className="text-[10px] font-black text-slate-900 uppercase tracking-tight">{item.name}</p>
                                <p className="text-[9px] font-bold text-slate-400 uppercase">Qty: {item.quantity}</p>
                              </div>
                            </div>
                            <div className="text-right">
                               <p className="text-[11px] font-black text-slate-900">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col items-end justify-center gap-4 lg:pl-8">
                      <div className="text-right">
                        <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Your Earnings</p>
                        <p className="text-2xl font-black text-slate-900 tracking-tighter">${vendorSubtotal.toFixed(2)}</p>
                      </div>
                      
                      <div className="flex flex-col gap-2 w-full lg:w-48">
                        <select 
                          value={currentStatus}
                          onChange={(e) => handleUpdateStatus(order._id, e.target.value)}
                          disabled={updating === order._id}
                          className="bg-slate-900 text-white text-[9px] font-black uppercase tracking-widest rounded-xl px-4 py-3 outline-none cursor-pointer disabled:opacity-50"
                        >
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorOrders;