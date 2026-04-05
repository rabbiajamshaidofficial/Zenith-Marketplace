import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ShieldCheck } from 'lucide-react';

const VendorWaiting = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md"
      >
        <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
          <Clock className="w-10 h-10 text-indigo-600" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4">
          Under Review
        </h2>
        <p className="text-slate-500 text-sm font-light leading-relaxed mb-8">
          The Zenith administration is currently reviewing your store application. 
          To maintain our collective standard of excellence, this process can take up to 24 hours.
        </p>
        <div className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-50 rounded-full border border-slate-100">
          <ShieldCheck className="w-4 h-4 text-indigo-600" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-700">Application Submitted</span>
        </div>
      </motion.div>
    </div>
  );
};

export default VendorWaiting;