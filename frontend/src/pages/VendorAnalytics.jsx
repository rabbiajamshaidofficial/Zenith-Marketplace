import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, ShoppingBag, ArrowUpRight, BarChart3 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import axios from 'axios';

const VendorAnalytics = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/vendors/analytics', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setData(res.data.chartData);
      } catch (err) {
        // Fallback dummy data for visual representation if API is not ready
        setData([
          { name: 'Mon', sales: 4000 },
          { name: 'Tue', sales: 3000 },
          { name: 'Wed', sales: 5000 },
          { name: 'Thu', sales: 2780 },
          { name: 'Fri', sales: 1890 },
          { name: 'Sat', sales: 2390 },
          { name: 'Sun', sales: 3490 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="space-y-8"
    >
      {/* HEADER SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400">Revenue Stream</h2>
                <p className="text-4xl font-black tracking-tighter mt-2">Performance Index</p>
              </div>
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md">
                <BarChart3 className="text-indigo-400" />
              </div>
            </div>
            
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '15px', fontSize: '10px', fontWeight: 'bold' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-indigo-600/20 blur-[100px] rounded-full"></div>
        </div>

        <div className="space-y-6">
          <AnalyticsMiniCard icon={<Users size={20}/>} label="Traffic" value="1.2k" sub="Unique Visitors" color="indigo" />
          <AnalyticsMiniCard icon={<ShoppingBag size={20}/>} label="Conversion" value="14.2%" sub="+2.1% from last week" color="emerald" />
          <AnalyticsMiniCard icon={<TrendingUp size={20}/>} label="Avg Order" value="$240" sub="Standard Value" color="slate" />
        </div>
      </div>
    </motion.div>
  );
};

const AnalyticsMiniCard = ({ icon, label, value, sub, color }) => {
  const colors = {
    indigo: 'bg-indigo-50 text-indigo-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    slate: 'bg-slate-50 text-slate-600'
  };
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-6">
      <div className={`p-4 ${colors[color]} rounded-2xl`}>{icon}</div>
      <div>
        <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">{label}</p>
        <p className="text-2xl font-black text-slate-900 tracking-tighter">{value}</p>
        <p className="text-[8px] font-bold text-slate-400 uppercase mt-1">{sub}</p>
      </div>
    </div>
  );
};

export default VendorAnalytics;