import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, 
  ArrowRight, 
  Sparkles, 
  Filter, 
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [addingId, setAddingId] = useState(null);

  const categories = [
    'All', 'watch', 'smartphone', 'smartwatch', 
    'smartglass', 'computing', 'home accessories', 'ear buds'
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products');
        setProducts(res.data);
        setFilteredProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Handle Filtering logic with robust case checking
  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(p => 
        p.category?.toLowerCase().trim() === activeCategory.toLowerCase().trim()
      );
      setFilteredProducts(filtered);
    }
  }, [activeCategory, products]);

  // Add to Cart Function
  const addToCart = (product) => {
    setAddingId(product._id);
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item._id === product._id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Dispatch event to update Navbar count
    window.dispatchEvent(new Event('storage'));

    // Feedback duration for the button
    setTimeout(() => setAddingId(null), 1500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* 1. HERO EDITORIAL SECTION */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 border-b border-slate-200 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-6">
               <span className="h-px w-8 bg-indigo-600"></span>
               <p className="text-indigo-600 text-[10px] font-black uppercase tracking-[0.5em]">Global Curations 2026</p>
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 uppercase leading-[0.85] mb-8">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">Zenith</span><br/>Collection
            </h1>
            <div className="flex items-center gap-6">
                <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all duration-500 shadow-lg shadow-slate-200">
                    Explore All <ArrowRight size={14} />
                </button>
                <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-slate-200 overflow-hidden shadow-sm">
                            <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                        </div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-4 border-white bg-indigo-50 flex items-center justify-center text-[10px] font-bold text-indigo-600 shadow-sm">+1k</div>
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter italic">Trusted by global collectors</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="hidden lg:block max-w-[280px] text-right"
          >
             <p className="text-slate-400 text-xs font-medium leading-relaxed mb-6 italic">
               "Redefining the digital marketplace with curated excellence and premium vendor connectivity."
             </p>
             <div className="flex justify-end gap-2 text-slate-900 font-black text-[10px] uppercase tracking-widest">
               <span>Quality</span>
               <span className="text-indigo-600">•</span>
               <span>Vision</span>
               <span className="text-indigo-600">•</span>
               <span>Zenith</span>
             </div>
          </motion.div>
        </div>
        <h2 className="absolute -bottom-10 left-0 text-[18vw] font-black text-slate-50/50 leading-none select-none -z-0">STUDIO</h2>
      </section>

      {/* 2. FILTER & UTILITY BAR (Sticky) */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-6 md:px-12 py-6">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-8 overflow-x-auto w-full md:w-auto no-scrollbar">
                <button className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-900 shrink-0">
                    <Filter size={14} className="group-hover:rotate-180 transition-transform duration-500" />
                    Filters
                </button>
                <div className="flex gap-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">
                    {categories.map((cat) => (
                      <span 
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`cursor-pointer transition-all pb-1 border-b-2 ${
                          activeCategory.toLowerCase() === cat.toLowerCase() 
                          ? 'text-slate-900 border-slate-900 font-black' 
                          : 'border-transparent hover:text-indigo-600'
                        }`}
                      >
                        {cat}
                      </span>
                    ))}
                </div>
            </div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                Showing <span className="text-slate-900">{filteredProducts.length}</span> Masterpieces
            </p>
        </div>
      </div>

      {/* 3. PRODUCT GRID */}
      <main className="max-w-[1400px] mx-auto px-6 md:px-12 py-16">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-12"
        >
          {loading ? (
             <div className="col-span-full py-40 text-center">
                <div className="w-12 h-12 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Loading Collection...</p>
             </div>
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <motion.div 
                key={product._id}
                variants={itemVariants}
                className="group relative"
              >
                {/* Image Container with Link */}
                <div className="relative aspect-[3/4] mb-5 overflow-hidden rounded-[2rem] bg-white border border-slate-100 shadow-sm transition-all duration-700 group-hover:shadow-xl group-hover:shadow-indigo-100/40 group-hover:-translate-y-1.5">
                  <Link to={`/product/${product._id}`}>
                    <img 
                      src={product.image} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
                      alt={product.name} 
                    />
                  </Link>
                  
                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-2 backdrop-blur-[1px]">
                      <button 
                        onClick={() => addToCart(product)}
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 hover:bg-indigo-600 hover:text-white transition-all duration-300 shadow-sm"
                      >
                          <ShoppingBag size={16} />
                      </button>
                      <Link to={`/product/${product._id}`} className="px-5 py-2.5 bg-white rounded-full text-[9px] font-black uppercase tracking-widest text-slate-900 hover:bg-indigo-600 hover:text-white transition-all duration-300 shadow-sm">
                          Detail
                      </Link>
                  </div>

                  {/* Premium Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full border border-white/50 flex items-center gap-1.5 shadow-sm">
                      <Sparkles size={10} className="text-indigo-600" />
                      <span className="text-[7px] font-black uppercase tracking-widest text-slate-900">Elite</span>
                  </div>
                </div>
                
                {/* Info Section */}
                <div className="px-1">
                  <div className="flex justify-between items-start mb-2">
                    <div className="max-w-[75%]">
                      <p className="text-[8px] font-black text-indigo-600 uppercase tracking-widest mb-1 truncate flex items-center gap-1">
                         <ShieldCheck size={9} />
                         {product.vendor?.storeName || 'Zenith Store'}
                      </p>
                      <Link to={`/product/${product._id}`}>
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-tighter leading-tight line-clamp-1 group-hover:text-indigo-600 transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                    </div>
                    <p className="text-sm font-black text-slate-900 tracking-tighter text-right">${product.price}</p>
                  </div>

                  <p className="text-slate-400 text-[10px] font-medium leading-relaxed line-clamp-1 mb-5 transition-colors group-hover:text-slate-500">
                    {product.description}
                  </p>
                  
                  <button 
                    onClick={() => addToCart(product)}
                    disabled={addingId === product._id}
                    className="w-full group/btn relative py-3.5 bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-500 hover:border-slate-900 disabled:bg-slate-900 disabled:border-slate-900"
                  >
                    <div className="relative z-10 flex items-center justify-center gap-2 text-[9px] font-black uppercase tracking-[0.2em] text-slate-900 group-hover/btn:text-white transition-colors duration-500">
                      {addingId === product._id ? (
                        <span className="flex items-center gap-2 text-white">Added <CheckCircle2 size={12} /></span>
                      ) : (
                        <>Add to Collection <ArrowUpRight size={12} /></>
                      )}
                    </div>
                    <div className={`absolute inset-0 bg-slate-900 transition-transform duration-500 ease-[0.16, 1, 0.3, 1] ${addingId === product._id ? 'translate-y-0' : 'translate-y-full group-hover/btn:translate-y-0'}`}></div>
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-40 text-center">
               <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">No products found in this category.</p>
            </div>
          )}
        </motion.div>
      </main>

      <footer className="bg-white border-t border-slate-100 py-20 px-6 text-center">
          <div className="max-w-xl mx-auto">
            <div className="w-12 h-1 bg-indigo-600 mx-auto mb-10"></div>
            <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-4">The Zenith Promise</h4>
            <p className="text-slate-400 text-[10px] font-medium leading-relaxed mb-8 uppercase tracking-[0.2em]">
                Authenticity guaranteed for every piece in our collection.
            </p>
            <button className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] hover:tracking-[0.6em] transition-all duration-500">
                Curation Process
            </button>
          </div>
      </footer>
    </div>
  );
};

export default Shop;