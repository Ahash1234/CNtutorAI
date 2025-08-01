import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

export default function HeroHeader() {
  return (
    <header className="relative overflow-hidden py-16 px-4">
      <div className="wave-pattern absolute inset-0 opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 animate-gradient" />
      
      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <motion.h1 
          className="text-4xl md:text-6xl font-bold text-slate-800 dark:text-white mb-4 font-poppins animate-float"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Sri Shanmugha Institute of Engineering and Technology
        </motion.h1>
        
        <motion.h2 
          className="text-2xl md:text-3xl font-medium text-slate-600 dark:text-slate-300 mb-8 font-inter"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Computer Networks – Smart Learning Portal
        </motion.h2>
        
        <motion.div 
          className="inline-flex items-center px-6 py-3 glassmorphism rounded-full"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
        >
          <Rocket className="text-indigo-500 mr-2" size={20} />
          <span className="text-slate-700 dark:text-slate-300 font-medium">
            Next-Gen Learning Experience
          </span>
        </motion.div>
      </div>
    </header>
  );
}
