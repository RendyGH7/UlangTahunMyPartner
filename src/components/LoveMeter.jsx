import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

const LoveMeter = () => {
  const [value, setValue] = useState(50);

  const handleComplete = () => {
    if (value >= 100) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#EC4899', '#F472B6']
      });
    }
  };

  return (
    <section className="py-20 flex flex-col items-center">
      <div className="text-center mb-12">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-3xl md:text-5xl font-playful font-bold text-gradient mb-4"
        >
          Love Meter ❤️
        </motion.h2>
        <p className="text-slate-500 font-elegant text-xl italic">
          "Seberapa besar cintamu hari ini?"
        </p>
      </div>

      <div className="glass p-8 md:p-12 rounded-[3rem] shadow-2xl w-full max-w-md text-center">
        <div className="relative mb-8">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 - (value / 100) }}
            className="text-red-500 mx-auto"
            style={{ width: '120px', height: '120px' }}
          >
            <Heart size={120} fill="currentColor" opacity={0.2 + (value / 100) * 0.8} />
          </motion.div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-3xl font-bold text-white drop-shadow-md">{value}%</span>
          </div>
        </div>

        <input 
          type="range" 
          min="0" 
          max="100" 
          value={value}
          onChange={(e) => setValue(parseInt(e.target.value))}
          onMouseUp={handleComplete}
          className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-secondary mb-6"
        />

        <p className="text-lg font-bold text-slate-600 dark:text-slate-300">
          {value < 30 && "Lagi ngambek ya? 🥺"}
          {value >= 30 && value < 70 && "Sayang banget! 🥰"}
          {value >= 70 && value < 100 && "Cinta mati! 😍"}
          {value === 100 && "YEEEYYYYY MWAHH MWAHH MWAHH I LOVE YOU SO MUCH! 💖✨"}
        </p>
      </div>
    </section>
  );
};

export default LoveMeter;
