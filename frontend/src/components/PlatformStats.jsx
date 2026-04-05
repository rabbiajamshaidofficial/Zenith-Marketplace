import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Globe, ShieldCheck, Zap } from 'lucide-react';

const Counter = ({ value, duration = 3 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
      let start = 0;
      const end = numericValue;
      const totalMiliseconds = duration * 1000;
      const increment = end / (totalMiliseconds / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}{value.replace(/[0-9]/g, '')}</span>;
};

const stats = [
  { id: 1, label: "Curated Vendors", value: "500+", icon: ShieldCheck },
  { id: 2, label: "Global Logistics", value: "24h", icon: Globe },
  { id: 3, label: "Unique Pieces", value: "12k+", icon: Zap },
];

// Luxury reveal variants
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
  hidden: { 
    opacity: 0, 
    y: 40,
    filter: "blur(10px)" // Softens the entrance
  },
  visible: { 
    opacity: 1, 
    y: 0,
    filter: "blur(0px)",
    transition: { 
      duration: 1.5, // Longer duration for elegance
      ease: [0.19, 1, 0.22, 1] // The "Luxury" easing curve
    }
  }
};

const PlatformStats = () => {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden relative">
      {/* Refined Header Reveal */}
      <motion.div 
        initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
        viewport={{ once: true, margin: "-100px" }}
        className="flex flex-col items-center text-center mb-16"
      >
        <h2 className="text-[10px] uppercase tracking-[0.6em] text-indigo-600 font-black mb-4">
          The Zenith Standard
        </h2>
        <p className="text-3xl md:text-4xl font-medium text-slate-900 tracking-tight max-w-2xl leading-tight">
          Uniting global excellence through <span className="italic text-slate-400">precision</span> and scale.
        </p>
        
        <div className="mt-8 w-[1px] h-12 bg-gradient-to-b from-indigo-600 to-transparent" />
      </motion.div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 relative"
      >
        {/* Connector Line Reveal */}
        <motion.div 
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
          className="hidden md:block absolute top-[28px] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-100 to-transparent -z-10 origin-left" 
        />

        {stats.map((stat, index) => (
          <motion.div 
            key={stat.id}
            variants={itemVariants}
            className="group flex flex-col items-center text-center cursor-default relative"
          >
            {/* Icon Aura */}
            <div className="relative mb-8">
              <div className="absolute -inset-4 rounded-full bg-indigo-50 opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-700 blur-xl" />
              <div className="relative w-14 h-14 flex items-center justify-center text-slate-300 group-hover:text-indigo-600 transition-colors duration-500">
                <stat.icon size={28} strokeWidth={1} className="group-hover:rotate-[15deg] transition-transform duration-500" />
              </div>
            </div>

            {/* Stat Number */}
            <h3 className="text-6xl md:text-7xl font-medium text-slate-900 tracking-tighter mb-4 tabular-nums transition-all duration-700 group-hover:tracking-normal group-hover:text-indigo-950">
              <Counter value={stat.value} duration={3} />
            </h3>

            {/* Label */}
            <div className="flex flex-col items-center gap-4">
              <p className="text-[10px] uppercase tracking-[0.5em] text-slate-400 font-bold group-hover:text-slate-900 transition-colors duration-500">
                {stat.label}
              </p>
              <div className="w-0 h-[1.5px] bg-indigo-600 group-hover:w-12 transition-all duration-500 ease-out" />
            </div>

            {/* Ghost Background Number */}
            <span className="absolute -z-20 text-[8rem] font-black text-slate-400/[0.03] select-none pointer-events-none transition-opacity duration-1000 opacity-0 group-hover:opacity-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              0{index + 1}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default PlatformStats;