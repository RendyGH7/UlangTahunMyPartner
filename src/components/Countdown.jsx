import React from 'react';
import Countdown from 'react-countdown';
import { motion } from 'framer-motion';

const CountdownTimer = () => {
  // Set to next year's birthday (assuming today is May 1st, 2026)
  // Let's assume her birthday is next year same date for the countdown to next birthday
  const nextBirthday = new Date('2027-05-01T00:00:00');

  const renderer = ({ days, hours, minutes, seconds, completed }) => {
    if (completed) {
      return <span className="text-gradient">SELAMAT ULANG TAHUN KEMBALI MY HONEY BUNNY SWEETTYY! ❤️</span>;
    } else {
      return (
        <div className="flex gap-4 md:gap-8 justify-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 md:w-24 md:h-24 glass rounded-2xl flex items-center justify-center text-2xl md:text-4xl font-bold text-primary mb-2 shadow-xl border border-white/20">
              {days}
            </div>
            <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-slate-400">Hari</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 md:w-24 md:h-24 glass rounded-2xl flex items-center justify-center text-2xl md:text-4xl font-bold text-secondary mb-2 shadow-xl border border-white/20">
              {hours}
            </div>
            <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-slate-400">Jam</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 md:w-24 md:h-24 glass rounded-2xl flex items-center justify-center text-2xl md:text-4xl font-bold text-accent mb-2 shadow-xl border border-white/20">
              {minutes}
            </div>
            <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-slate-400">Menit</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 md:w-24 md:h-24 glass rounded-2xl flex items-center justify-center text-2xl md:text-4xl font-bold text-red-400 mb-2 shadow-xl border border-white/20">
              {seconds}
            </div>
            <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-slate-400">Detik</span>
          </div>
        </div>
      );
    }
  };

  return (
    <section className="py-20 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        className="max-w-4xl mx-auto px-4"
      >
        <h2 className="text-3xl md:text-5xl font-playful font-bold text-gradient mb-4">
          Menuju Ulang Tahun Berikutnya
        </h2>
        <p className="text-slate-500 font-elegant text-xl mb-12 italic">
          "Setiap hari adalah penantian untuk merayakanmu lagi..."
        </p>
        
        <div className="relative">
          {/* Decorative Circles */}
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl" />
          
          <Countdown date={nextBirthday} renderer={renderer} />
        </div>
      </motion.div>
    </section>
  );
};

export default CountdownTimer;
