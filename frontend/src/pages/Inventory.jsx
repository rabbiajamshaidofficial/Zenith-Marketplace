import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trash2, 
  Edit3, 
  Package, 
  X,
  Save,
  Loader2
} from 'lucide-react';

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editModal, setEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [updating, setUpdating] = useState(false);

  // Categories must match the Backend Enum exactly
  const categories = [
    'Smartphones', 
    'Earbuds', 
    'Smartwatches', 
    'Smart Glasses', 
    'Home Accessories', 
    'Computing'
  ];

  const fetchInventory = async () => {
    try {
      const token = localStorage.getItem('token');
      // Changed to my_inventory to match your route fix
      const res = await axios.get('http://localhost:5000/api/products/my_inventory', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(res.data);
    } catch (err) {
      console.error("Vault Access Error:", err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Archiving this product will remove it from the live shop. Proceed?")) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:5000/api/products/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProducts(products.filter(p => p._id !== id));
      } catch (err) {
        console.error("Deletion Error:", err.response?.data?.message || err.message);
      }
    }
  };

  const handleEditClick = (product) => {
    setSelectedProduct({ ...product });
    setEditModal(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/products/${selectedProduct._id}`, selectedProduct, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEditModal(false);
      fetchInventory(); 
    } catch (err) {
      // Improved error logging to catch the "Enum Validation" error
      const errorMsg = err.response?.data?.message || "Failed to update product.";
      console.error("Update Error:", errorMsg);
      alert(errorMsg);
    } finally {
      setUpdating(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, staggerChildren: 0.1 } 
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] p-6 md:p-12 selection:bg-indigo-100 selection:text-indigo-900 relative">
      
      <header className="max-w-7xl mx-auto mb-16">
        <h1 className="text-6xl font-black tracking-tighter text-slate-900 uppercase leading-[0.85]">
          Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">Inventory</span>
        </h1>
      </header>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400">Masterpiece / ID</th>
                <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400">Category</th>
                <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400">Market Price</th>
                <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400">Vault Stock</th>
                <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Management</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {!loading && products.map((product) => (
                <motion.tr 
                  key={product._id} 
                  layout
                  className="group hover:bg-slate-50/50 transition-all duration-300"
                >
                  <td className="p-8">
                    <div className="flex items-center gap-5">
                      <div className="relative w-16 h-16 rounded-2xl overflow-hidden shadow-md">
                        <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
                      </div>
                      <div>
                        <span className="block text-sm font-black text-slate-900 uppercase tracking-tighter leading-tight">
                          {product.name}
                        </span>
                        <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">UID: {product._id.slice(-6)}</span>
                      </div>
                    </div>
                  </td>
                  
                  <td className="p-8 text-[9px] font-black uppercase tracking-widest text-slate-500">{product.category}</td>
                  
                  <td className="p-8 text-sm font-black text-slate-900 tracking-tighter">${product.price}</td>
                  
                  <td className="p-8">
                    <div className="flex flex-col gap-2">
                      <span className={`text-[10px] font-black uppercase tracking-widest ${product.stock < 5 ? 'text-amber-500' : 'text-slate-900'}`}>
                        {product.stock} Units
                      </span>
                      <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min((product.stock / 100) * 100, 100)}%` }}
                          className={`h-full rounded-full ${
                            product.stock === 0 ? 'bg-red-400' : 
                            product.stock < 10 ? 'bg-amber-400' : 'bg-indigo-600'
                          }`}
                        />
                      </div>
                    </div>
                  </td>
                  
                  <td className="p-8 text-right">
                    <div className="flex justify-end gap-2 transition-opacity duration-300">
                      <button 
                        onClick={() => handleEditClick(product)}
                        className="p-3 bg-white border border-slate-100 text-slate-400 rounded-xl hover:bg-slate-900 hover:text-white transition-all shadow-sm"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(product._id)}
                        className="p-3 bg-white border border-slate-100 text-slate-400 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all shadow-sm"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && !loading && (
            <div className="p-20 text-center text-slate-400 text-xs font-bold uppercase tracking-widest">
              No products found in your vault.
            </div>
          )}
        </div>
      </motion.div>

      {/* EDIT MODAL */}
      <AnimatePresence>
        {editModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditModal(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                <h2 className="text-xl font-black uppercase tracking-tighter text-slate-900">Update Masterpiece</h2>
                <button onClick={() => setEditModal(false)} className="text-slate-400 hover:text-slate-900"><X size={20}/></button>
              </div>

              <form onSubmit={handleUpdate} className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Product Name</label>
                  <input 
                    type="text"
                    required
                    value={selectedProduct?.name || ''}
                    onChange={(e) => setSelectedProduct({...selectedProduct, name: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Price ($)</label>
                    <input 
                      type="number"
                      required
                      value={selectedProduct?.price || ''}
                      onChange={(e) => setSelectedProduct({...selectedProduct, price: e.target.value})}
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Stock Count</label>
                    <input 
                      type="number"
                      required
                      value={selectedProduct?.stock || ''}
                      onChange={(e) => setSelectedProduct({...selectedProduct, stock: e.target.value})}
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Category</label>
                  <select 
                    value={selectedProduct?.category || ''}
                    required
                    onChange={(e) => setSelectedProduct({...selectedProduct, category: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-900 focus:outline-none focus:border-indigo-600 transition-colors"
                  >
                    <option value="" disabled>Select Category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <button 
                  disabled={updating}
                  type="submit"
                  className="w-full py-5 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all disabled:opacity-50"
                >
                  {updating ? <Loader2 className="animate-spin" size={16} /> : <Save size={16} />}
                  Save Changes
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Inventory;