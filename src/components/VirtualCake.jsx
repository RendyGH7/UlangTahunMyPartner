import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind, Flame, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const VirtualCake = () => {
  const [isBlown, setIsBlown] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [volume, setVolume] = useState(0);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);
  const animationIdRef = useRef(null);

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyserRef.current);
      analyserRef.current.fftSize = 256;
      const bufferLength = analyserRef.current.frequencyBinCount;
      dataArrayRef.current = new Uint8Array(bufferLength);
      
      setIsListening(true);
      checkVolume();
    } catch (err) {
      console.error("Microphone access denied:", err);
      alert("Akses mikrofon ditolak. Kamu bisa klik lilin untuk meniupnya!");
    }
  };

  const checkVolume = () => {
    if (!analyserRef.current) return;
    
    analyserRef.current.getByteFrequencyData(dataArrayRef.current);
    let sum = 0;
    for (let i = 0; i < dataArrayRef.current.length; i++) {
      sum += dataArrayRef.current[i];
    }
    const average = sum / dataArrayRef.current.length;
    setVolume(average);

    if (average > 50) { // Threshold for blowing
      blowCandle();
    } else {
      animationIdRef.current = requestAnimationFrame(checkVolume);
    }
  };

  const blowCandle = () => {
    setIsBlown(true);
    setIsListening(false);
    if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
    if (audioContextRef.current) audioContextRef.current.close();
    
    confetti({
      particleCount: 200,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#3B82F6', '#EC4899', '#A855F7', '#FFD700']
    });
  };

  const resetCake = () => {
    setIsBlown(false);
    setVolume(0);
  };

  return (
    <section id="cake" className="py-20 flex flex-col items-center">
      <div className="text-center mb-12">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl md:text-6xl font-playful font-bold text-gradient mb-4"
        >
          Tiup Lilinnya! 🎂
        </motion.h2>
        <p className="text-slate-500 font-elegant text-xl italic">
          "Make a wish, then blow..."
        </p>
      </div>

      <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
        {/* Cake Base */}
        <div className="absolute bottom-0 w-48 h-32 md:w-64 md:h-40 bg-pink-200 rounded-t-3xl shadow-xl border-b-8 border-pink-300">
          <div className="absolute top-4 left-0 right-0 h-4 bg-white/40" />
          <div className="absolute top-12 left-0 right-0 h-4 bg-white/40" />
          <div className="absolute top-20 left-0 right-0 h-4 bg-white/40" />
        </div>
        
        {/* Plate */}
        <div className="absolute bottom-0 w-56 h-4 md:w-72 md:h-6 bg-slate-200 rounded-full shadow-md" />

        {/* Candle */}
        <div 
          className="absolute bottom-32 md:bottom-40 w-4 h-16 md:w-6 md:h-20 bg-blue-400 rounded-t-full flex justify-center cursor-pointer"
          onClick={blowCandle}
        >
          <div className="w-1 h-full bg-blue-500/30" />
          
          <AnimatePresence>
            {!isBlown && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.2, 1], y: [0, -5, 0] }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ repeat: Infinity, duration: 0.5 }}
                className="absolute -top-8 w-6 h-10 md:w-8 md:h-12 bg-orange-400 rounded-full blur-[2px] flex items-center justify-center"
              >
                <div className="w-3 h-6 bg-yellow-300 rounded-full" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Smoke after blowing */}
        <AnimatePresence>
          {isBlown && (
            <motion.div
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], y: -50, x: [0, 10, -10, 0] }}
              className="absolute bottom-48 md:bottom-60 text-slate-400"
            >
              <Wind size={24} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-12 space-y-4 flex flex-col items-center">
        {!isBlown ? (
          <>
            {!isListening ? (
              <button 
                onClick={startListening}
                className="px-8 py-3 bg-primary text-white rounded-full font-bold shadow-lg btn-hover flex items-center gap-2"
              >
                Gunakan Mic untuk Meniup 🎙️
              </button>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="w-48 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-secondary" 
                    animate={{ width: `${Math.min(volume * 2, 100)}%` }}
                  />
                </div>
                <p className="text-sm text-slate-400 animate-pulse">Ayo tiup lebih kencang! 🌬️</p>
              </div>
            )}
            <p className="text-xs text-slate-400">(Atau klik pada lilin untuk meniup)</p>
          </>
        ) : (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center"
          >
            <h3 className="text-2xl font-bold text-secondary mb-4">Yeay! Happy Birthday! 🎉</h3>
            <button 
              onClick={resetCake}
              className="px-6 py-2 glass rounded-full text-sm font-bold"
            >
              Nyalakan Lilin Lagi
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default VirtualCake;
