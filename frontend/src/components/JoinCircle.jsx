import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const JoinCircle = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative overflow-hidden bg-slate-950 rounded-[3rem] p-12 md:p-20 text-center shadow-2xl shadow-indigo-900/20"
      >
        {/* Background Decorative Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent opacity-50" />
        
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-[10px] uppercase tracking-[0.4em] text-indigo-400 font-bold mb-6">The Inner Circle</h2>
          <p className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-8 leading-tight">
            Experience commerce <br /> 
            <span className="italic font-light text-slate-400 font-serif">without boundaries.</span>
          </p>
          
          <p className="text-slate-400 font-light mb-12 text-sm md:text-base leading-relaxed max-w-lg mx-auto">
            Join 10,000+ members receiving early access to global drops, 
            exclusive vendor interviews, and priority worldwide shipping.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 bg-white/5 p-2 rounded-2xl md:rounded-full border border-white/10 backdrop-blur-md focus-within:border-white/20 transition-all">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-transparent w-full px-6 py-3 text-white outline-none font-light placeholder:text-slate-600"
            />
            <button className="w-full sm:w-auto px-8 py-3 bg-white text-slate-950 rounded-xl md:rounded-full font-bold text-[11px] uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all duration-500 flex items-center justify-center gap-2 whitespace-nowrap">
              Apply for Access <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <p className="mt-8 text-[9px] uppercase tracking-widest text-slate-600 font-medium">
            Strictly curated. Zero spam.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default JoinCircle;