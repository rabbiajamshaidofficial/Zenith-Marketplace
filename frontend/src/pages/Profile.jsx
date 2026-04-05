import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Shield, Calendar } from 'lucide-react';

const Profile = () => {
  const user = JSON.parse(localStorage.getItem('user'));

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-32 pb-20 px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden"
      >
        <div className="h-32 bg-gradient-to-r from-indigo-600 to-violet-700 w-full" />
        
        <div className="px-12 pb-12">
          <div className="relative -mt-16 mb-8">
            <div className="w-32 h-32 rounded-3xl bg-white p-1.5 shadow-xl">
              <div className="w-full h-full rounded-2xl bg-slate-900 flex items-center justify-center text-white text-4xl font-black">
                {user.name?.charAt(0)}
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">
                {user.name}
              </h1>
              <p className="text-slate-400 text-[10px] font-bold tracking-[0.3em] uppercase mt-2">
                Account Overview
              </p>
            </div>
            
            <div className="flex gap-3">
              <span className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border ${
                user.role === 'admin' 
                ? 'bg-indigo-50 text-indigo-600 border-indigo-100' 
                : 'bg-slate-50 text-slate-600 border-slate-100'
              }`}>
                {user.role} Status
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InfoTile icon={<Mail className="w-4 h-4" />} label="Email Address" value={user.email} />
            <InfoTile icon={<Shield className="w-4 h-4" />} label="Security Role" value={user.role} />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const InfoTile = ({ icon, label, value }) => (
  <div className="p-6 bg-slate-50/50 border border-slate-100 rounded-2xl">
    <div className="flex items-center gap-3 text-slate-400 mb-2">
      {icon}
      <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
    </div>
    <p className="text-sm font-bold text-slate-800">{value}</p>
  </div>
);

export default Profile;