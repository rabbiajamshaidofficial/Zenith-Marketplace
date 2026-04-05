import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Package, 
  DollarSign, 
  Image as ImageIcon, 
  Layers, 
  Info,
  CheckCircle2,
  AlertCircle,
  UploadCloud,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AddProduct = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    image: '', 
    stock: ''
  });

  // CLOUDINARY UPLOAD LOGIC
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "zenith products"); 
    data.append("cloud_name", "dgnx1slnb"); 

    try {
      const resp = await axios.post(
        "https://api.cloudinary.com/v1_1/dgnx1slnb/image/upload",
        data
      );
      // Set the returned secure URL to our form state
      setFormData(prev => ({ ...prev, image: resp.data.secure_url }));
    } catch (err) {
      console.error("Upload Error:", err);
      alert("Image upload failed. Please check your network or Cloudinary settings.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.image) return alert("Please upload a product image first.");

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/products/', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Return to inventory view on success
      navigate('/vendor/inventory');
    } catch (error) {
      console.error("Error adding product", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto pb-20"
    >
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h2 className="text-3xl font-black tracking-tighter text-slate-900 uppercase">
            Product <span className="text-indigo-600">Studio</span>
          </h2>
          <p className="text-slate-400 text-[10px] font-black tracking-[0.3em] uppercase mt-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Media-Ready Deployment
          </p>
        </div>
        
        <div className="bg-indigo-50 px-6 py-3 rounded-2xl border border-indigo-100">
            <p className="text-indigo-600 text-[9px] font-black uppercase tracking-widest">Global Status</p>
            <p className="text-slate-900 text-xs font-bold mt-1">Live Deployment Ready</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT: MAIN FORM DATA */}
        <div className="lg:col-span-7 space-y-8">
          <section className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
                <Info size={120} />
            </div>
            
            <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
                    <Layers size={20} />
                </div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">Essential Attributes</h3>
            </div>

            <div className="space-y-6">
              <div className="group">
                <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3 block ml-1 transition-colors group-focus-within:text-indigo-600">Product Title</label>
                <input 
                  type="text"
                  className="w-full bg-slate-50 border-2 border-transparent rounded-2xl p-5 focus:bg-white focus:border-indigo-100 outline-none transition-all font-bold text-slate-900 placeholder:text-slate-300"
                  placeholder="e.g. Nero Stealth Chronograph"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3 block ml-1">Market Price ($)</label>
                  <div className="relative">
                    <DollarSign size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="number"
                      className="w-full bg-slate-50 border-2 border-transparent rounded-2xl p-5 pl-12 focus:bg-white focus:border-indigo-100 outline-none transition-all font-bold text-slate-900"
                      placeholder="0.00"
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3 block ml-1">Available Stock</label>
                  <div className="relative">
                    <Package size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="number"
                      className="w-full bg-slate-50 border-2 border-transparent rounded-2xl p-5 pl-12 focus:bg-white focus:border-indigo-100 outline-none transition-all font-bold text-slate-900"
                      placeholder="Units"
                      onChange={(e) => setFormData({...formData, stock: e.target.value})}
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3 block ml-1">Tech Category</label>
                <select 
                  className="w-full bg-slate-50 border-2 border-transparent rounded-2xl p-5 focus:bg-white focus:border-indigo-100 outline-none transition-all font-bold text-slate-900 appearance-none cursor-pointer"
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  required
                >
                  <option value="">Choose Catalog Segment...</option>
                  <option value="Smartphones">Smartphones</option>
                  <option value="Earbuds">Earbuds</option>
                  <option value="Smartwatches">Smartwatches</option>
                  <option value="Smart Glasses">Smart Glasses</option>
                  <option value="Home Accessories">Home Accessories</option>
                  <option value="Computing">Computing</option>
                </select>
              </div>
            </div>
          </section>

          <section className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-3 block ml-1">Editorial Copy</label>
            <textarea 
              rows="6"
              className="w-full bg-slate-50 border-2 border-transparent rounded-2xl p-6 focus:bg-white focus:border-indigo-100 outline-none transition-all font-medium text-slate-600 resize-none leading-relaxed"
              placeholder="Tell the story of this product..."
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              required
            />
          </section>
        </div>

        {/* RIGHT: ASSET UPLOAD & PREVIEW */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <UploadCloud size={20} />
                    </div>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900">Media Asset</h3>
                </div>
                {formData.image && (
                    <button 
                      type="button"
                      onClick={() => setFormData({...formData, image: ''})} 
                      className="text-red-400 hover:text-red-600 transition-colors"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            {/* UPLOAD ZONE / PREVIEW */}
            {!formData.image ? (
                <label className="relative group cursor-pointer block">
                    <input type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
                    <div className="aspect-[4/5] bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 group-hover:border-indigo-300 transition-all flex flex-col items-center justify-center gap-4">
                        {uploadingImage ? (
                            <div className="flex flex-col items-center gap-4">
                              <div className="w-10 h-10 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                              <p className="text-[9px] font-black uppercase tracking-widest text-indigo-600">Uploading...</p>
                            </div>
                        ) : (
                            <>
                                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-indigo-600 group-hover:scale-110 transition-all">
                                    <ImageIcon size={32} strokeWidth={1.5} />
                                </div>
                                <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Click to Upload Asset</p>
                            </>
                        )}
                    </div>
                </label>
            ) : (
              <div className="relative aspect-[4/5] bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 group">
                <AnimatePresence mode="wait">
                    <motion.img 
                      key={formData.image}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      src={formData.image} 
                      className="h-full w-full object-cover" 
                      alt="Preview" 
                    />
                </AnimatePresence>

                {/* OVERLAY MOCKUP */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white backdrop-blur-[2px]">
                   <p className="text-[8px] font-black uppercase tracking-[0.3em] text-indigo-300 mb-1">{formData.category || 'Category'}</p>
                   <h4 className="text-xl font-bold tracking-tight line-clamp-1">{formData.name || 'Untitled Product'}</h4>
                   <p className="text-lg font-black mt-1">${formData.price || '0'}</p>
                </div>
              </div>
            )}
          </div>

          {/* ACTION BOX */}
          <div className="bg-[#0f172a] p-10 rounded-[2.5rem] shadow-2xl shadow-indigo-200/20 text-white relative overflow-hidden">
            <div className="relative z-10">
                <h4 className="text-sm font-bold mb-2">Finalize Launch</h4>
                <p className="text-slate-400 text-[10px] font-medium leading-relaxed mb-8">Deploying will immediately push this product to the global marketplace catalog.</p>
                
                <button 
                  type="submit"
                  disabled={loading || uploadingImage || !formData.image}
                  className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[10px] hover:bg-white hover:text-slate-900 transition-all duration-500 shadow-xl shadow-indigo-900/20 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <CheckCircle2 size={18} />
                      Commit Product
                    </>
                  )}
                </button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl"></div>
          </div>

          {/* TIPS */}
          <div className="flex items-start gap-4 p-6 rounded-3xl border border-slate-100 bg-slate-50/50">
            <AlertCircle size={18} className="text-indigo-600 shrink-0 mt-1" />
            <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-slate-900 mb-1">Expert Tip</p>
                <p className="text-[10px] font-medium text-slate-500 leading-relaxed">Ensure your image aspect ratio is approximately <span className="text-indigo-600 font-bold">4:5</span> for the most premium visual hierarchy.</p>
            </div>
          </div>

        </div>
      </form>
    </motion.div>
  );
};

export default AddProduct;