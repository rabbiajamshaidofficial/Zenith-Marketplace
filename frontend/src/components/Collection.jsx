import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 1, name: 'Curated Tech', items: '240+ Items', color: 'bg-indigo-50' },
  { id: 2, name: 'Artisan Decor', items: '180+ Items', color: 'bg-purple-50' },
  { id: 3, name: 'Elite Apparel', items: '310+ Items', color: 'bg-pink-50' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
  }
};

const Collections = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-[10px] uppercase tracking-[0.4em] text-indigo-600 font-bold mb-3">The Directory</h2>
          <p className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Explore our <span className="italic font-light">prime</span> collections.
          </p>
        </motion.div>
        <Link 
          to="/shop" 
          className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400 hover:text-indigo-600 transition-colors border-b border-slate-200 pb-1"
        >
          View All Categories
        </Link>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {categories.map((cat) => (
          <Link key={cat.id} to="/shop">
            <motion.div
              variants={cardVariants}
              whileHover={{ y: -12, scale: 1.02 }}
              className={`relative aspect-[4/5] ${cat.color} rounded-[2rem] p-10 overflow-hidden group cursor-pointer border border-white/50 shadow-sm transition-shadow hover:shadow-xl h-full`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Featured</span>
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{cat.name}</h3>
                  <p className="text-sm text-slate-500 font-medium">{cat.items}</p>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </section>
  );
};

export default Collections;