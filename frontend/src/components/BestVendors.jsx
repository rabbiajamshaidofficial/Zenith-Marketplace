import React from 'react';
import { motion } from 'framer-motion';
import { Star, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const vendors = [
  {
    id: 1,
    name: "Aura Ceramics",
    category: "Artisan Decor",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&q=80&w=800",
    description: "Hand-sculpted minimalist stoneware from northern Italy."
  },
  {
    id: 2,
    name: "Vantage Tech",
    category: "Premium Electronics",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=800",
    description: "Engineering tomorrow's essentials with refined aesthetics."
  },
  {
    id: 3,
    name: "Lumière Edit",
    category: "High-End Apparel",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
    description: "Sustainable luxury fabrics tailored for the modern silhouette."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
  }
};

const BestVendors = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-[10px] uppercase tracking-[0.4em] text-indigo-600 font-bold mb-3">Elite Partners</h2>
          <p className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Meet our <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">top-rated</span> curators.
          </p>
        </motion.div>
        <button className="group flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-slate-500 hover:text-indigo-600 transition-colors">
          View All Vendors <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-10"
      >
        {vendors.map((vendor) => (
          <motion.div
            key={vendor.id}
            variants={itemVariants}
            className="group relative"
          >
            {/* Image Container */}
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden mb-6 shadow-2xl shadow-indigo-100/50">
              <img 
                src={vendor.image} 
                alt={vendor.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm border border-white/50">
                <CheckCircle2 className="w-3 h-3 text-indigo-600" />
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-800">Verified</span>
              </div>
            </div>

            <div className="px-2">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{vendor.name}</h3>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">{vendor.category}</p>
                </div>
                <div className="flex items-center gap-1 bg-indigo-50 px-2 py-1 rounded-lg">
                  <Star className="w-3 h-3 text-indigo-600 fill-indigo-600" />
                  <span className="text-xs font-bold text-indigo-600">{vendor.rating}</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 font-light leading-relaxed mb-6 line-clamp-2">
                {vendor.description}
              </p>
              <button className="w-full py-3 rounded-xl border border-slate-200 text-[10px] uppercase tracking-widest font-bold text-slate-800 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300">
                Visit Store
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default BestVendors;