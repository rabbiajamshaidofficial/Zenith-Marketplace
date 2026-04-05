import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ChevronLeft,
  ShieldCheck,
  Truck,
  MapPin,
  CheckCircle2,
  Package,
  ExternalLink
} from 'lucide-react';
import useCartStore from '../store/useCartStore';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  
  const [step, setStep] = useState('cart'); 
  const [address, setAddress] = useState({ street: '', city: '', zip: '' });
  const [orderId, setOrderId] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const subtotal = getTotalPrice();
  const shipping = subtotal > 500 ? 0 : 25;
  const total = subtotal + shipping;

  const handleProceedToAddress = () => {
    if (!user) {
      alert("Please login to proceed with checkout");
      navigate('/login');
      return;
    }
    setStep('address');
  };

  const handlePlaceOrder = async () => {
    if (!user || !user.email) {
      alert("User authentication error. Please re-login.");
      return;
    }

    if (!address.street || !address.city || !address.zip) {
      alert("Please provide complete shipping details.");
      return;
    }

    setStep('processing');
    
    try {
      const processedItems = cart.map(item => ({
        _id: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
        category: item.category,
        vendor: item.vendorId || item.vendor || "69c9f6cdd1fc448b92c2dd9a", 
        status: 'Processing'
      }));

      const orderPayload = {
        items: processedItems,
        totalAmount: total,
        shippingAddress: address,
        userEmail: user.email,
        customerName: user.name || "Customer",
        userId: user._id || user.id
      };

      const response = await fetch('http://localhost:5000/api/orders/place', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      if (response.ok) {
        const data = await response.json();
        setOrderId(data._id.slice(-8).toUpperCase()); 
        setStep('success');
        clearCart(); 
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || "Order failed");
      }
    } catch (error) {
      console.error("Order Error:", error);
      alert(error.message || "Something went wrong. Please try again.");
      setStep('address');
    }
  };

  const CartNavbar = () => (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-100 px-6 py-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <button 
          onClick={() => step === 'address' ? setStep('cart') : navigate(-1)}
          disabled={step === 'processing' || step === 'success'}
          className={`group flex items-center gap-2 text-[9px] font-black uppercase tracking-widest transition-all ${
            step === 'success' ? 'opacity-0 pointer-events-none' : 'text-slate-400 hover:text-slate-900'
          }`}
        >
          <ChevronLeft size={14} /> {step === 'address' ? 'Back to Items' : 'Continue Shopping'}
        </button>
        <h1 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-900">
          {step === 'success' ? 'Confirmation' : step === 'address' ? 'Shipping Details' : `Your Selection (${cart.length})`}
        </h1>
        <ShoppingBag size={14} className="text-slate-900" />
      </div>
    </nav>
  );

  if (cart.length === 0 && step !== 'success' && step !== 'processing') {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="text-slate-300" size={32} />
          </div>
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tighter mb-2">Your cart is empty</h2>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-8">Curate your collection to see items here</p>
          <Link to="/" className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-[0.3em] hover:bg-indigo-600 transition-all shadow-lg">
            Start Shopping <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-indigo-100 pb-20">
      <CartNavbar />

      <main className="max-w-5xl mx-auto px-6 pt-28">
        <AnimatePresence mode="wait">
          
          {step === 'processing' && (
            <motion.div 
              key="processing"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="relative">
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  className="w-16 h-16 border-4 border-slate-100 border-t-indigo-600 rounded-full"
                />
                <Package className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-slate-400" size={20} />
              </div>
              <p className="mt-8 text-[10px] font-black uppercase tracking-[0.4em] text-slate-900 animate-pulse">Securing order in database...</p>
            </motion.div>
          )}

          {step === 'success' && (
            <motion.div 
              key="success"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              className="max-w-md mx-auto relative z-[110]"
            >
              <div className="bg-white rounded-[3rem] border border-slate-100 p-10 text-center shadow-2xl relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-50 rounded-full blur-3xl opacity-50" />
                <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8 relative z-10">
                  <CheckCircle2 className="text-emerald-500" size={40} />
                </div>
                <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-2 relative z-10">Masterpiece Secured</h2>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-10">Your selection is being prepared for dispatch</p>
                <div className="bg-slate-50/50 backdrop-blur-sm rounded-2xl p-6 mb-10 border border-slate-100 text-left">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Order ID</span>
                    <span className="text-[10px] font-black text-slate-900 tracking-wider">#{orderId}</span>
                  </div>
                  <div className="h-px bg-slate-200/50 w-full mb-4" />
                  <div className="flex justify-between items-center">
                    <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Estimated Arrival</span>
                    <span className="text-[10px] font-black text-indigo-600">3-5 Business Days</span>
                  </div>
                </div>
                <div className="flex flex-col gap-3 relative z-10">
                  <button 
                    onClick={() => navigate('/my-orders')}
                    className="w-full py-4 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all shadow-lg"
                  >
                    Track Order <ExternalLink size={14} />
                  </button>
                  <Link to="/" className="w-full py-4 bg-white border border-slate-200 text-slate-900 rounded-xl text-[9px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:border-slate-900 transition-all">
                    Return to Shop
                  </Link>
                </div>
              </div>
            </motion.div>
          )}

          {(step === 'cart' || step === 'address') && (
            <motion.div 
              key="grid-view"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  {step === 'cart' ? (
                    <motion.div key="cart-list" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="flex flex-col gap-4">
                      {cart.map((item) => (
                        <div key={item._id} className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center gap-6 group hover:shadow-md transition-all">
                          <div className="w-24 h-28 rounded-xl overflow-hidden bg-slate-50 flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[7px] font-black text-indigo-600 uppercase tracking-widest mb-1">{item.category}</p>
                            <h3 className="text-sm font-black text-slate-900 uppercase truncate mb-1">{item.name}</h3>
                            <p className="text-xs font-light text-slate-400 mb-4">${item.price}</p>
                            <div className="flex items-center gap-4">
                              <div className="flex items-center border border-slate-100 rounded-lg p-1 bg-slate-50">
                                <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-slate-900"><Minus size={10} /></button>
                                <span className="w-8 text-center text-[10px] font-black text-slate-900">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-slate-900"><Plus size={10} /></button>
                              </div>
                              <button onClick={() => removeFromCart(item._id)} className="text-slate-300 hover:text-red-500 transition-colors p-1"><Trash2 size={14} /></button>
                            </div>
                          </div>
                          <div className="text-right hidden sm:block">
                            <p className="text-sm font-black text-slate-900 uppercase tracking-tighter">${(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div key="address-form" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} className="bg-white p-10 rounded-[2rem] border border-slate-100">
                      <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600"><MapPin size={18}/></div>
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900">Destination Details</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                          <label className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-2 block ml-1">Street Address</label>
                          <input type="text" placeholder="e.g. 123 Zenith Plaza" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 text-[11px] font-bold text-slate-900 outline-none focus:border-indigo-600 transition-colors" onChange={(e) => setAddress({...address, street: e.target.value})} />
                        </div>
                        <div>
                          <label className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-2 block ml-1">City</label>
                          <input type="text" placeholder="City" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 text-[11px] font-bold text-slate-900 outline-none focus:border-indigo-600 transition-colors" onChange={(e) => setAddress({...address, city: e.target.value})} />
                        </div>
                        <div>
                          <label className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-2 block ml-1">Postal Code</label>
                          <input type="text" placeholder="Zip" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-4 text-[11px] font-bold text-slate-900 outline-none focus:border-indigo-600 transition-colors" onChange={(e) => setAddress({...address, zip: e.target.value})} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="lg:col-span-4">
                <div className="bg-white rounded-3xl border border-slate-100 p-6 sticky top-28 shadow-sm">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 mb-6">Summary</h2>
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <span>Subtotal</span>
                      <span className="text-slate-900">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                      <span>Shipping</span>
                      <span className="text-slate-900">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="h-px bg-slate-50 my-2" />
                    <div className="flex justify-between text-lg font-black uppercase tracking-tighter text-slate-900">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                  {step === 'cart' ? (
                    <button onClick={handleProceedToAddress} className="w-full py-4 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-indigo-600 transition-all shadow-lg group">
                      Add Shipping Info <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : (
                    <button onClick={handlePlaceOrder} disabled={!address.street} className={`w-full py-4 rounded-xl text-[9px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 transition-all shadow-lg ${!address.street ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
                      Secure Payment <ShieldCheck size={14} />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
};

export default Cart;