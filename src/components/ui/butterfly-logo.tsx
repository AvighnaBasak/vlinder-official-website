import { motion } from "framer-motion";
import butterflyLogo from "./vlinder-butterfly.png";

export function ButterflyLogo() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="fixed top-6 left-6 z-50"
    >
      <div className="relative group cursor-pointer" onClick={scrollToTop}>
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/30 to-rose-500/30 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
        
        {/* Logo container */}
        <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#030303]/90 backdrop-blur-md border border-white/10 flex items-center justify-center overflow-hidden group-hover:border-indigo-500/40 transition-all duration-300 shadow-lg">
          <img
            src={butterflyLogo}
            alt="Vlinder Browser"
            className="w-7 h-7 md:w-8 md:h-8 object-contain group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      </div>
    </motion.div>
  );
}

