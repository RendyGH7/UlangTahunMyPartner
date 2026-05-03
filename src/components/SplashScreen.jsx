import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lottie from 'react-lottie-player';

// You would typically have a lottie json file here, but I'll use a placeholder animation or simple motion
const SplashScreen = ({ onFinish }) => {
  const [text, setText] = useState('');
  const fullText = "Menyiapkan kejutan untukmu...";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 100);

    const timer = setTimeout(onFinish, 4000);
    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onFinish]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-white to-pink-50 dark:from-slate-900 dark:to-slate-800"
    >
      <div className="relative">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-8xl mb-8 filter drop-shadow-lg"
        >
          💖
        </motion.div>
        <motion.div
          className="absolute -top-4 -right-4"
          animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          ✨
        </motion.div>
      </div>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "200px" }}
        transition={{ duration: 3 }}
        className="h-1 bg-secondary rounded-full mb-4"
      />

      <h2 className="text-2xl font-elegant text-secondary font-bold">
        {text}
        <motion.span
          animate={{ opacity: [0, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
        >
          |
        </motion.span>
      </h2>
    </motion.div>
  );
};

export default SplashScreen;
