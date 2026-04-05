import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Store, Tag, Sparkles, Send } from 'lucide-react';

const VendorJoinForm = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    storeName: '',
    storeType: 'Premium Electronics',
    storeDescription: ''
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      // Updated to match the backend route exactly
      const response = await axios.post('http://localhost:5000/api/users/apply-vendor', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.status === 200 || response.status === 201) {
        // Update local storage user role to pending_vendor so the UI updates
        const user = JSON.parse(localStorage.getItem('user'));
        const updatedUser = { ...user, role: 'pending_vendor' };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        navigate('/approval-pending');
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert(error.response?.data?.message || "Application failed. You might already have a pending request.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-6">
      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
        <div className="p-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-2">
              Become a <span className="text-indigo-600">Zenith</span> Merchant
            </h2>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em]">Apply to join our curated marketplace</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Store Identity */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Store Identity</label>
              <div className="relative group">
                <Store className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                <input 
                  required
                  type="text"
                  placeholder="Xoomascos"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 transition-all outline-none text-sm font-bold text-slate-700"
                  value={formData.storeName}
                  onChange={(e) => setFormData({...formData, storeName: e.target.value})}
                />
              </div>
            </div>

            {/* Niche Category */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Niche Category</label>
              <div className="relative">
                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <select 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 transition-all outline-none text-sm font-bold text-slate-700 appearance-none"
                  value={formData.storeType}
                  onChange={(e) => setFormData({...formData, storeType: e.target.value})}
                >
                  <option value="Premium Electronics">Premium Electronics</option>
                  <option value="Editorial Fashion">Editorial Fashion</option>
                  <option value="Minimalist Home">Minimalist Home</option>
                  <option value="Artisan Coffee">Artisan Coffee</option>
                </select>
              </div>
            </div>

            {/* Brand Vision */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Brand Vision</label>
              <div className="relative group">
                <Sparkles className="absolute left-4 top-5 w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                <textarea 
                  required
                  rows="4"
                  placeholder="A highly qualified and warranted electronics store..."
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 transition-all outline-none text-sm font-bold text-slate-700 resize-none"
                  value={formData.storeDescription}
                  onChange={(e) => setFormData({...formData, storeDescription: e.target.value})}
                ></textarea>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              disabled={loading}
              type="submit"
              className="w-full py-5 bg-slate-900 hover:bg-indigo-600 text-white rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] transition-all duration-500 shadow-lg shadow-indigo-100 flex items-center justify-center gap-3 group disabled:opacity-70"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  Submit Application
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VendorJoinForm;