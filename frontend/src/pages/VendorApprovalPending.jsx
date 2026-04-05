import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ShieldCheck, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VendorApprovalPending = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[2.5rem] p-12 shadow-2xl shadow-slate-200/50 text-center border border-slate-100"
      >
        <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
          <Clock className="w-10 h-10 text-indigo-600" />
        </div>

        <h1 className="text-3xl font-black tracking-tighter text-slate-900 uppercase mb-4">
          Review <span className="text-indigo-600">Pending</span>
        </h1>
        
        <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">
          Your application for the Zenith Merchant program is currently being reviewed by our governance team. This typically takes 24-48 hours.
        </p>

        <div className="bg-slate-50 rounded-2xl p-6 mb-8 flex items-start gap-4 text-left">
          <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-1" />
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-800 mb-1">Eagle Eye Security</p>
            <p className="text-[11px] text-slate-400 font-medium">Your seller tools are locked until verification is complete.</p>
          </div>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="flex items-center justify-center gap-2 w-full py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-indigo-600 transition-all duration-300"
        >
          <ArrowLeft size={16} /> Return to Marketplace
        </button>
      </motion.div>
    </div>
  );
};

export default VendorApprovalPending;