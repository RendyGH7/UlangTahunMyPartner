import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const handleScroll = () => {
      if (Math.random() > 0.8) {
        const id = Date.now();
        const left = Math.random() * 100;
        const size = Math.random() * 20 + 10;
        setHearts(prev => [...prev, { id, left, size }]);
        
        setTimeout(() => {
          setHearts(prev => prev.filter(h => h.id !== id));
        }, 3000);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
      <AnimatePresence>
        {hearts.map(heart => (
          <motion.div
            key={heart.id}
            initial={{ y: '100vh', opacity: 0, x: `${heart.left}vw` }}
            animate={{ y: '-10vh', opacity: [0, 1, 0], x: `${heart.left + (Math.random() * 10 - 5)}vw` }}
            exit={{ opacity: 0 }}
            transition={{ duration: 3, ease: "linear" }}
            style={{ fontSize: heart.size }}
            className="absolute text-secondary/40"
          >
            ❤️
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

const Balloons = () => {
  const [balloons, setBalloons] = useState([]);

  const addBalloon = () => {
    const id = Date.now();
    const colors = ['bg-red-400', 'bg-blue-400', 'bg-pink-400', 'bg-yellow-400', 'bg-purple-400'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 80 + 10;
    setBalloons(prev => [...prev, { id, color, left }]);
  };

  useEffect(() => {
    const interval = setInterval(addBalloon, 5000);
    return () => clearInterval(interval);
  }, []);

  const popBalloon = (id) => {
    setBalloons(prev => prev.filter(b => b.id !== id));
    // Could add a pop sound here
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      <AnimatePresence>
        {balloons.map(b => (
          <motion.div
            key={b.id}
            initial={{ y: '110vh' }}
            animate={{ y: '-20vh' }}
            exit={{ scale: 2, opacity: 0 }}
            transition={{ duration: 15, ease: "linear" }}
            style={{ left: `${b.left}%` }}
            className={`absolute w-12 h-16 ${b.color} rounded-full cursor-pointer pointer-events-auto shadow-xl`}
            onClick={() => popBalloon(b.id)}
          >
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-10 bg-slate-300/50" />
            <div className="absolute top-2 right-3 w-3 h-4 bg-white/30 rounded-full" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export { FloatingHearts, Balloons };
