import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Mail, Lock, User } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleManualAuth = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
    // Explicitly set profilePic to null for manual registration so Navbar defaults to letter
    const payload = isLogin 
      ? { email: formData.email, password: formData.password }
      : { ...formData, profilePic: null };

    try {
      const response = await axios.post(`http://localhost:5000${endpoint}`, payload);
      
      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        navigate('/');
        window.location.reload(); 
      }
    } catch (error) {
      alert(error.response?.data?.message || "Authentication failed");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const response = await axios.post('http://localhost:5000/api/auth/google', {
        name: user.displayName,
        email: user.email,
        profilePic: user.photoURL,
        googleId: user.uid,
      });

      if (response.data.success) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        navigate('/'); 
        window.location.reload();
      }
    } catch (error) {
      console.error("Google Login Failed:", error);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.19, 1, 0.22, 1] }
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.4 } }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6 pt-32 pb-12 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-100/50 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-100/50 rounded-full blur-[120px] -z-10" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-[440px] bg-white/80 backdrop-blur-xl border border-white shadow-2xl shadow-slate-200/50 rounded-[2.5rem] p-10 md:p-12"
      >
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-sm text-slate-500 font-light">
            {isLogin ? 'Enter your details to access your sanctuary.' : 'Join the collective of global excellence.'}
          </p>
        </div>

        <div className="space-y-3 mb-8">
          <button 
            type="button"
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 px-6 py-3.5 border border-slate-200 rounded-2xl hover:bg-white hover:border-indigo-200 hover:shadow-md transition-all duration-300 group"
          >
            <FcGoogle className="w-5 h-5" />
            <span className="text-[11px] uppercase tracking-[0.15em] font-bold text-slate-700">Continue with Google</span>
          </button>
        </div>

        <div className="relative mb-8 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
          <span className="relative px-4 text-[10px] uppercase tracking-widest text-slate-400 bg-transparent backdrop-blur-sm">or email</span>
        </div>

        <form className="space-y-5" onSubmit={handleManualAuth}>
          <AnimatePresence mode="wait">
            {!isLogin && (
              <motion.div
                key="name-field"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="relative"
              >
                <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="FULL NAME" 
                  required
                  className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-transparent focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 rounded-2xl text-[10px] tracking-widest outline-none transition-all uppercase font-bold text-slate-700 placeholder:text-slate-400"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="EMAIL ADDRESS" 
              required
              className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-transparent focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 rounded-2xl text-[10px] tracking-widest outline-none transition-all uppercase font-bold text-slate-700 placeholder:text-slate-400"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="password" 
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="PASSWORD" 
              required
              className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-transparent focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 rounded-2xl text-[10px] tracking-widest outline-none transition-all uppercase font-bold text-slate-700 placeholder:text-slate-400"
            />
          </div>

          <button type="submit" className="w-full py-4 bg-slate-900 hover:bg-indigo-600 text-white rounded-2xl text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-500 flex items-center justify-center gap-2 group shadow-xl shadow-indigo-100 mt-4">
            {isLogin ? 'Sign In' : 'Register Now'}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-10 text-center">
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-[10px] uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors font-bold"
          >
            {isLogin ? "Don't have an account? Create one" : "Already a member? Sign in"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;