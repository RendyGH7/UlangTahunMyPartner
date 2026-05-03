import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Mail, Star } from 'lucide-react';

const WishSection = () => {
  // Pesan utama untuk pasangan
  const message = `
    Sayangku,

    Selamat ulang tahun! Di hari yang spesial ini, aku ingin kamu tahu betapa berartinya kehadiranmu dalam hidupku. 
    Kamu adalah cahaya yang menerangi hari-hariku, dan tawa yang selalu aku rindukan.

    Terima kasih telah bersabar menghadapiku, telah mencintaiku dengan tulus, dan telah menjadi bagian dari 
    setiap cerita indah yang kita bangun bersama. Aku berharap di usiamu yang baru ini, kamu selalu diberikan 
    kebahagiaan, kesehatan, dan semua impianmu satu per satu menjadi nyata.

    Aku akan selalu di sini, mendukungmu, menjagamu, dan mencintaimu lebih dari hari kemarin. 
    Semoga kita bisa terus merayakan momen-momen indah seperti ini selamanya.

    I love you more than words can say.

    Selamanya Milikmu,
    Rendy Fernando Tambunan
  `;

  return (
    <section id="wish" className="py-20 max-w-4xl mx-auto px-4">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="inline-block p-4 rounded-full bg-secondary/10 mb-4"
        >
          <Mail size={40} className="text-secondary" />
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-playful font-bold text-gradient mb-4"
        >
          Surat Untukmu
        </motion.h2>
        <p className="text-slate-500 font-elegant text-xl italic">
          "Pesan kecil dari lubuk hatiku yang paling dalam..."
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative"
      >
        {/* Decorative Elements */}
        <div className="absolute -top-10 -right-10 text-yellow-400 opacity-20 animate-pulse">
          <Star size={100} fill="currentColor" />
        </div>
        <div className="absolute -bottom-10 -left-10 text-secondary opacity-20 animate-bounce">
          <Heart size={100} fill="currentColor" />
        </div>

        {/* Letter Container */}
        <div className="glass rounded-[2rem] p-8 md:p-16 shadow-2xl border border-white/40 bg-white/30 dark:bg-slate-900/40 relative overflow-hidden">
          {/* Paper Texture Overlay */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/paper.png')]" />
          
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1.5 }}
              className="prose prose-pink dark:prose-invert max-w-none"
            >
              <pre className="whitespace-pre-wrap font-elegant text-xl md:text-2xl leading-relaxed text-slate-700 dark:text-slate-200 text-center md:text-left">
                {message}
              </pre>
            </motion.div>

            <div className="mt-16 flex justify-center md:justify-end">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="flex items-center gap-2 text-secondary font-bold text-xl font-elegant"
              >
                With Love <Heart size={24} fill="currentColor" />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default WishSection;
