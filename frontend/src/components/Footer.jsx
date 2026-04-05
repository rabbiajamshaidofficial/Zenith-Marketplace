import React from 'react';
import { motion } from 'framer-motion';

const footerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.1,
      duration: 0.8
    }
  }
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
      <motion.div 
        variants={footerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <motion.div variants={footerVariants} className="col-span-1 md:col-span-1">
            <div className="text-xl font-black tracking-[0.2em] text-slate-900 uppercase mb-6">
              Zenith<span className="text-indigo-600">.</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed font-light">
              Redefining the digital marketplace with curated excellence and premium vendor connectivity.
            </p>
          </motion.div>
          
          <motion.div variants={footerVariants}>
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-slate-900 mb-6">Navigation</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-light">
              <li className="hover:text-indigo-600 transition-colors cursor-pointer">Marketplace</li>
              <li className="hover:text-indigo-600 transition-colors cursor-pointer">Seller Dashboard</li>
              <li className="hover:text-indigo-600 transition-colors cursor-pointer">Brand Stories</li>
            </ul>
          </motion.div>

          <motion.div variants={footerVariants}>
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-slate-900 mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-light">
              <li className="hover:text-indigo-600 transition-colors cursor-pointer">Help Center</li>
              <li className="hover:text-indigo-600 transition-colors cursor-pointer">Terms of Service</li>
              <li className="hover:text-indigo-600 transition-colors cursor-pointer">Privacy Policy</li>
            </ul>
          </motion.div>

          <motion.div variants={footerVariants}>
            <h4 className="text-[10px] uppercase tracking-widest font-bold text-slate-900 mb-6">Newsletter</h4>
            <div className="flex items-center border-b border-slate-200 pb-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent text-sm w-full outline-none font-light text-slate-600"
              />
              <button className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 ml-2">Join</button>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          variants={footerVariants}
          className="pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400 font-bold">
            &copy; 2026 ZENITH MULTI-VENDOR PRO.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-all duration-300 hover:-translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-all duration-300 hover:-translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-all duration-300 hover:-translate-y-1">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;