import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import useCartStore from '../store/useCartStore'; 
import { 
  ShoppingBag, 
  Zap, 
  ChevronLeft, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  Star,
  ArrowUpRight,
  Package,
  CheckCircle2
} from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);

  // Accessing the addToCart action from Zustand
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(res.data);

        const relatedRes = await axios.get(`http://localhost:5000/api/products?category=${res.data.category}`);
        setRelated(relatedRes.data.filter(p => p._id !== id).slice(0, 4));
      } catch (err) {
        console.error("Error fetching masterpiece:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProductData();
  }, [id]);

  // Handle Add to Cart with visual feedback
  const handleAddToCart = () => {
    if (product) {
      console.log("Adding to cart:", product.name);
      addToCart(product);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-10 h-10 border-4 border-slate-100 border-t-indigo-600 rounded-full animate-spin"></div>
    </div>
  );

  if (!product) return <div className="text-center p-20 font-black uppercase tracking-widest text-slate-400">Product Not Found</div>;

  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      
      {/* SUCCESS NOTIFICATION */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10"
          >
            <CheckCircle2 size={16} className="text-indigo-400" />
            <span className="text-[9px] font-black uppercase tracking-[0.2em]">Added to Collection</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. REFINED NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-8 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)}
            className="group flex items-center gap-3 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-slate-900 transition-all"
          >
            <div className="w-7 h-7 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-slate-900 transition-colors">
              <ChevronLeft size={12} />
            </div>
            Back to Shop
          </button>
          <div className="flex items-center gap-6">
             <p className="hidden md:block text-[8px] font-black uppercase tracking-widest text-slate-300">
               ID: <span className="text-slate-600 italic">{product._id.slice(-6)}</span>
             </p>
             <div className="h-3 w-px bg-slate-200 hidden md:block"></div>
             <Link to="/cart">
                <ShoppingBag size={15} className="text-slate-900 cursor-pointer hover:text-indigo-600 transition-colors" />
             </Link>
          </div>
        </div>
      </nav>

      {/* REFINED MAIN GRID */}
      <main className="max-w-5xl mx-auto px-8 pt-28 pb-16 grid grid-cols-1 lg:grid-cols-[40%_1fr] gap-12">
        
        {/* 2. REFINED VISUAL COLUMN */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative sticky top-28 h-fit"
        >
          <div className="aspect-[4/5] rounded-[1.5rem] overflow-hidden bg-white border border-slate-100 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] group">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md border border-white/20 rounded-full text-[8px] font-black uppercase tracking-[0.2em] shadow-md text-indigo-600">
                {product.category}
              </span>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg border border-slate-50 max-w-[160px] hidden xl:block"
          >
            <div className="flex items-center gap-2 mb-2">
               <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600">
                 <ShieldCheck size={16} />
               </div>
               <div>
                 <p className="text-[6px] font-black text-slate-400 uppercase tracking-widest">Merchant</p>
                 <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-tighter truncate">
                   {product.vendor?.storeName || 'Zenith Official'}
                 </h4>
               </div>
            </div>
            <button className="flex items-center gap-1.5 text-[7px] font-black uppercase tracking-widest text-indigo-600 hover:gap-2 transition-all">
              Store <ArrowUpRight size={8} />
            </button>
          </motion.div>
        </motion.div>

        {/* 3. REFINED CONTENT COLUMN */}
        <div className="flex flex-col pt-2">
          <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-1.5 mb-3">
               {[1,2,3,4,5].map(i => <Star key={i} size={8} className="fill-indigo-600 text-indigo-600" />)}
               <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Verified Item</span>
            </div>
            
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tight leading-tight mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl font-light text-slate-900 tracking-tighter">${product.price}</span>
              <div className="h-3 w-px bg-slate-200"></div>
              <span className="text-[9px] font-black text-indigo-600 uppercase tracking-widest">Available</span>
            </div>

            <div className="h-px w-full bg-slate-100 mb-6" />
          </motion.div>

          <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.3 }}
             className="mb-8"
          >
            <h3 className="text-[8px] font-black uppercase tracking-[0.3em] text-indigo-600 mb-3">Narrative</h3>
            <p className="text-slate-500 leading-relaxed text-sm font-medium">
              {product.description || "A premium addition to your collection, designed with minimalist aesthetics and high-grade materials for the modern user."}
            </p>
          </motion.div>

          {/* ACTION BUTTONS */}
          <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4 }}
             className="flex flex-col gap-2.5 mb-10"
          >
            <button 
              onClick={handleAddToCart}
              className="group relative w-full h-12 bg-slate-900 overflow-hidden rounded-xl transition-all duration-300"
            >
              <div className="relative z-10 flex items-center justify-center gap-3 text-[9px] font-black uppercase tracking-[0.3em] text-white">
                <ShoppingBag size={14} /> Add to Cart
              </div>
              <div className="absolute inset-0 bg-indigo-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </button>
            
            <button className="w-full h-12 bg-white border border-slate-200 text-slate-900 rounded-xl text-[9px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:border-slate-900 transition-all">
              <Zap size={14} className="text-indigo-600" /> Buy Now
            </button>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.5 }}
             className="grid grid-cols-3 gap-2 p-5 bg-white rounded-2xl border border-slate-100"
          >
            <div className="text-center">
              <ShieldCheck className="text-slate-300 mx-auto mb-1.5" size={16} />
              <p className="text-[7px] font-black uppercase tracking-widest text-slate-900">Secure</p>
            </div>
            <div className="text-center border-x border-slate-100">
              <Truck className="text-slate-300 mx-auto mb-1.5" size={16} />
              <p className="text-[7px] font-black uppercase tracking-widest text-slate-900">Global</p>
            </div>
            <div className="text-center">
              <RotateCcw className="text-slate-300 mx-auto mb-1.5" size={16} />
              <p className="text-[7px] font-black uppercase tracking-widest text-slate-900">Support</p>
            </div>
          </motion.div>
        </div>
      </main>

      <section className="max-w-5xl mx-auto px-8 py-16 border-t border-slate-100">
        <div className="flex items-end justify-between mb-8">
           <div>
             <h2 className="text-[8px] font-black uppercase tracking-[0.4em] text-indigo-600 mb-2">Curations</h2>
             <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Related Items</h3>
           </div>
           <button className="text-[8px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
             View More
           </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {related.map((item) => (
            <Link to={`/product/${item._id}`} key={item._id} className="group">
              <div className="aspect-square rounded-2xl overflow-hidden bg-white border border-slate-100 mb-3 transition-all duration-500 group-hover:-translate-y-1">
                <img src={item.image} className="w-full h-full object-cover transition-all duration-700" alt={item.name} />
              </div>
              <h4 className="text-[9px] font-black uppercase tracking-tight text-slate-900 mb-1 truncate">{item.name}</h4>
              <p className="text-[9px] font-bold text-slate-400">${item.price}</p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="bg-slate-900 py-12 px-8 text-center rounded-t-[2rem]">
         <div className="max-w-sm mx-auto">
            <Package className="text-indigo-500 mx-auto mb-4" size={24} />
            <p className="text-slate-500 text-[8px] font-medium leading-relaxed tracking-[0.2em]">
              ZENITH MULTI-VENDOR • QUALITY ASSURED
            </p>
         </div>
      </footer>
    </div>
  );
};

export default ProductDetail;