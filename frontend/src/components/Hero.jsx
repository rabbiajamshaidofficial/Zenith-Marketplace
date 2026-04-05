import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { 
        duration: 1.2, 
        ease: [0.19, 1, 0.22, 1] 
      } 
    }
  };

  return (
    <div className="relative min-h-screen flex items-start justify-center bg-[#f8fafc] overflow-hidden pt-32 pb-10">
      
      {/* Full Page Animated Mesh Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-purple-200/40 rounded-full mix-blend-multiply filter blur-[120px] animate-blob"></div>
        <div className="absolute top-[10%] right-[-5%] w-[50%] h-[50%] bg-indigo-200/40 rounded-full mix-blend-multiply filter blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[10%] w-[60%] h-[60%] bg-pink-200/30 rounded-full mix-blend-multiply filter blur-[120px] animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-[15%] right-[5%] w-[45%] h-[45%] bg-blue-200/30 rounded-full mix-blend-multiply filter blur-[120px] animate-blob"></div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative max-w-5xl mx-auto px-6 text-center z-10 mt-12 md:mt-20"
      >
        
        {/* Main Heading */}
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-6"
        >
          Elevating the standard of <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600">
            multi-vendor commerce.
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p 
          variants={itemVariants}
          className="max-w-xl mx-auto text-base md:text-lg text-slate-500 mb-10 leading-relaxed font-light"
        >
          Discover a world where quality meets variety. Zenith brings together 
          premier global vendors in one refined digital experience.
        </motion.p>

        {/* Action Buttons & Search */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          {/* Show Search Bar only when logged in */}
          {user ? (
            <div className="relative group w-full max-w-md">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
              </div>
              <input 
                type="text" 
                placeholder="Search products, vendors, or styles..."
                className="w-full pl-14 pr-6 py-4 bg-white/60 backdrop-blur-md border border-slate-200 rounded-full text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 shadow-sm"
              />
            </div>
          ) : null}

          <button className="group px-10 py-4 bg-slate-900 hover:bg-indigo-600 text-white rounded-full font-semibold transition-all duration-300 flex items-center gap-2 shadow-2xl shadow-slate-200 whitespace-nowrap">
            Explore 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          {/* Show Join as Vendor only when NOT logged in */}
          {!user && (
            <Link 
              to="/join-vendor" 
              className="px-10 py-4 bg-white/50 backdrop-blur-md border border-slate-200 text-slate-800 hover:bg-white rounded-full font-semibold transition-all duration-300 shadow-sm whitespace-nowrap"
            >
              Join as Vendor
            </Link>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;