import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, User, Menu, X, LogOut, ChevronDown, LayoutDashboard, Store, Package } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useCartStore from '../store/useCartStore';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [imgError, setImgError] = useState(false); 
  const location = useLocation();
  const navigate = useNavigate();
  
  const dropdownRef = useRef(null);
  
  const cartCount = useCartStore((state) => 
    state.cart.reduce((total, item) => total + item.quantity, 0)
  );

  // Check if we are currently on the Shop page
  const isShopPage = location.pathname === '/shop';

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      // Reset error state and check if profilePic is the broken default-avatar
      setImgError(!parsedUser.profilePic || parsedUser.profilePic.includes('default-avatar.png')); 
    } else {
      setUser(null);
    }
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setShowDropdown(false);
    navigate('/'); 
  };

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.19, 1, 0.22, 1],
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: [0.19, 1, 0.22, 1] } 
    }
  };

  return (
    <nav className={`${isShopPage ? 'absolute' : 'fixed'} top-0 w-full z-[100] px-6 py-4 transition-all duration-500`}>
      <motion.div 
        variants={navVariants}
        initial="hidden"
        animate="visible"
        className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 px-8 py-4 rounded-2xl border 
        ${isScrolled 
          ? 'bg-white/70 backdrop-blur-2xl border-white/20 shadow-xl py-3' 
          : 'bg-white/40 backdrop-blur-xl border-white/40 shadow-sm'}`}
      >
        {/* Logo */}
        <motion.div variants={linkVariants} className="flex items-center">
          <Link to="/" className="text-xl md:text-2xl font-black tracking-[0.2em] text-slate-900 uppercase">
            Zenith<span className="text-indigo-600">.</span>
          </Link>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 text-[10px] font-extrabold uppercase tracking-[0.25em] text-slate-800">
          {['Marketplace', 'Vendors', 'Collections'].map((item) => (
            <motion.a 
              key={item} 
              variants={linkVariants}
              href="#" 
              className="relative group hover:text-indigo-600 transition-colors"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
            </motion.a>
          ))}
          
          {user && user.role !== 'vendor' && user.role !== 'pending_vendor' && user.role !== 'admin' && (
             <motion.div variants={linkVariants}>
                <Link to="/join-vendor" className="relative group text-indigo-600 hover:text-indigo-700 transition-colors">
                  Join as Vendor
                  <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
                </Link>
             </motion.div>
          )}
        </div>

        {/* Icons & Auth Section */}
        <motion.div variants={linkVariants} className="flex items-center gap-2 md:gap-4">
          
          <Link to="/cart" className="p-2 cursor-pointer hover:bg-indigo-50 rounded-full transition-colors group relative">
            <ShoppingBag className="w-5 h-5 text-slate-800 group-hover:text-indigo-600 transition-transform group-hover:scale-110" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  key={cartCount}
                  className="absolute top-1 right-1 bg-indigo-600 text-white text-[7px] font-black w-3.5 h-3.5 flex items-center justify-center rounded-full shadow-lg shadow-indigo-200"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          <div className="hidden sm:flex items-center ml-2 relative">
            <AnimatePresence mode="wait">
              {user ? (
                <motion.div
                  ref={dropdownRef}
                  key="user-profile"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="relative"
                >
                  <button 
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex items-center gap-3 p-1.5 pr-4 bg-white/50 border border-white/80 rounded-full hover:bg-white hover:shadow-md transition-all duration-300"
                  >
                    {user.profilePic && !imgError ? (
                      <div className="relative group">
                        <img 
                          src={user.profilePic} 
                          alt={user.name} 
                          onError={() => setImgError(true)} 
                          className="w-8 h-8 rounded-full object-cover border-2 border-white shadow-sm transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 rounded-full border border-slate-900/5 pointer-events-none" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-600 to-violet-700 flex items-center justify-center border border-white shadow-lg shadow-indigo-100/50 transition-all duration-300 hover:shadow-indigo-200/50">
                        <span className="text-[11px] font-black text-white uppercase tracking-tighter">
                          {user.name ? user.name.charAt(0) : 'U'}
                        </span>
                      </div>
                    )}
                    
                    <div className="flex flex-col items-start">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-700 flex items-center gap-2">
                        {user.name ? user.name.split(' ')[0] : 'User'}
                        {user.role === 'admin' && (
                          <span className="px-1.5 py-0.5 bg-indigo-600 text-[7px] text-white rounded font-black tracking-tighter">ADMIN</span>
                        )}
                        {(user.role === 'vendor' || user.role === 'pending_vendor') && (
                          <span className={`px-1.5 py-0.5 ${user.role === 'vendor' ? 'bg-emerald-600' : 'bg-amber-500'} text-[7px] text-white rounded font-black tracking-tighter`}>
                            {user.role === 'vendor' ? 'VENDOR' : 'PENDING'}
                          </span>
                        )}
                      </span>
                    </div>
                    <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform duration-300 ${showDropdown ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {showDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-3 w-52 bg-white/95 backdrop-blur-xl border border-slate-100 shadow-2xl rounded-2xl py-2 overflow-hidden"
                      >
                        {user.role === 'admin' && (
                          <Link 
                            to="/admin/dashboard" 
                            onClick={() => setShowDropdown(false)}
                            className="flex items-center gap-3 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-indigo-600 hover:bg-indigo-50 transition-colors"
                          >
                            <LayoutDashboard className="w-4 h-4" />
                            Eagle Eye Portal
                          </Link>
                        )}

                        {(user.role === 'vendor' || user.role === 'pending_vendor') && (
                          <Link 
                            to="/vendor/dashboard" 
                            onClick={() => setShowDropdown(false)}
                            className="flex items-center gap-3 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-emerald-600 hover:bg-emerald-50 transition-colors"
                          >
                            <Store className="w-4 h-4" />
                            Merchant Console
                          </Link>
                        )}

                        <Link 
                          to="/my-orders" 
                          onClick={() => setShowDropdown(false)}
                          className="flex items-center gap-3 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-colors"
                        >
                          <Package className="w-4 h-4" />
                          My Orders
                        </Link>

                        {user.role !== 'vendor' && user.role !== 'pending_vendor' && user.role !== 'admin' && (
                          <Link 
                            to="/join-vendor" 
                            onClick={() => setShowDropdown(false)}
                            className="flex items-center gap-3 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-indigo-600 hover:bg-indigo-50 transition-colors"
                          >
                            <Store className="w-4 h-4" />
                            Join as Vendor
                          </Link>
                        )}

                        <Link 
                          to="/profile" 
                          onClick={() => setShowDropdown(false)}
                          className="flex items-center gap-3 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-colors"
                        >
                          <User className="w-4 h-4" />
                          Account
                        </Link>
                        
                        <button 
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-red-500 hover:bg-red-50 transition-colors border-t border-slate-50"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <Link to="/login">
                  <motion.button
                    key="login-btn"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-2.5 bg-slate-900 hover:bg-indigo-600 text-white rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-lg shadow-slate-200"
                  >
                    Login
                  </motion.button>
                </Link>
              )}
            </AnimatePresence>
          </div>

          <button className="md:hidden text-slate-800 ml-2" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </motion.div>
      </motion.div>
    </nav>
  );
};

export default Navbar;