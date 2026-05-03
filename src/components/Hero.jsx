import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Stars, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Decor */}
      <div className="absolute top-20 left-10 animate-bounce delay-700 opacity-20">
        <Heart size={48} className="text-primary" />
      </div>
      <div className="absolute bottom-20 right-10 animate-pulse opacity-20">
        <Stars size={64} className="text-secondary" />
      </div>
      <div className="absolute top-1/2 left-1/4 animate-float opacity-10">
        <Sparkles size={100} className="text-accent" />
      </div>

      <div className="text-center z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.span 
            className="inline-block px-4 py-1 rounded-full glass text-secondary font-bold text-sm mb-6 border border-secondary/20"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            It's a Very Special Day! ✨
          </motion.span>
          
          <h1 className="text-5xl md:text-9xl font-playful font-bold mb-6">
            Selamat Ulang Tahun, <br />
            <span className="text-gradient">My Bububbb ❤️</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-xl md:text-3xl font-elegant text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            Semoga harimu seindah senyummu dan sehangat kasih sayangmu. 
            Terima kasih telah menjadi bagian terindah dalam hidupku.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: "spring" }}
            className="mt-12 flex flex-wrap justify-center gap-4"
          >
            <button 
              className="px-8 py-4 bg-secondary text-white rounded-full font-bold shadow-lg shadow-secondary/30 btn-hover flex items-center gap-2"
              onClick={() => document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' })}
            >
              Lihat Kenangan Kita <Heart size={20} fill="currentColor" />
            </button>
            <button 
              className="px-8 py-4 glass text-primary rounded-full font-bold border border-primary/20 btn-hover"
              onClick={() => document.getElementById('wish').scrollIntoView({ behavior: 'smooth' })}
            >
              Baca Pesanku
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Mouse scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50"
      >
        <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-slate-400 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
