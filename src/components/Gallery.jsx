import React, { useState, useEffect } from 'react';
import PhotoAlbum from "react-photo-album";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { motion, AnimatePresence } from 'framer-motion';

// Optimized photos with realistic aspect ratios to prevent distortion
const photos = [
  { src: "/images/Bidadari1.jpeg", width: 1080, height: 1350, title: "Bidadari 1", description: "Keanggunanmu yang tak terlukiskan..." },
  { src: "/images/Bidadari2.jpeg", width: 1080, height: 1080, title: "Bidadari 2", description: "Senyum yang selalu menenangkan jiwa." },
  { src: "/images/Bidadari3.jpeg", width: 1080, height: 1440, title: "Bidadari 3", description: "Mempesona dalam setiap tatapan." },
  { src: "/images/Bidadari4.jpeg", width: 1440, height: 1080, title: "Bidadari 4", description: "Cahaya terindah dalam hidupku." },
  { src: "/images/Bidadari5.jpeg", width: 1080, height: 1350, title: "Bidadari 5", description: "Selamanya di dalam hatiku." },
  { src: "/images/Bidadari6.jpeg", width: 1080, height: 1080, title: "Bidadari 6", description: "Cantikmu abadi, sayang." },
  { src: "/images/Bunga.jpeg", width: 1440, height: 1080, title: "Bunga", description: "Mekar indah seperti cintaku padamu." },
  { src: "/images/Dimsum1.jpeg", width: 1440, height: 1080, title: "Momen Dimsum", description: "Rasa yang manis, semanis kenangan kita." },
  { src: "/images/Dimsum2.jpeg", width: 1080, height: 1080, title: "Favorit Kita", description: "Kebahagiaan sederhana bersamamu." },
  { src: "/images/Fotbar1.jpeg", width: 1080, height: 1350, title: "Kita Berdua", description: "Dunia terasa milik kita berdua." },
  { src: "/images/Fotbar2.jpeg", width: 1080, height: 1440, title: "Kebersamaan", description: "Setiap detik bersamamu adalah anugerah." },
  { src: "/images/Fotbar3.jpeg", width: 1080, height: 1080, title: "Selalu Bersama", description: "Takkan pernah kulepaskan genggaman ini." },
  { src: "/images/Fotbar4.jpeg", width: 1440, height: 1080, title: "Tawa Kita", description: "Suara favoritku adalah tawamu." },
  { src: "/images/Fotbar5.jpeg", width: 1080, height: 1350, title: "Pelukan Hangat", description: "Rumah ternyaman adalah pelukanmu." },
  { src: "/images/Fotbar6.jpeg", width: 1080, height: 1440, title: "Masa Depan", description: "Membangun mimpi indah bersamamu." },
  { src: "/images/Hadiah1.jpeg", width: 1080, height: 1080, title: "Kejutan Kecil", description: "Untukmu yang paling berharga." },
  { src: "/images/Hadiah2.jpeg", width: 1440, height: 1080, title: "Tanda Cinta", description: "Tak sebanding dengan cintamu padaku." },
  { src: "/images/Makan1.jpeg", width: 1440, height: 1080, title: "Makan Malam", description: "Suasana romantis, hati yang bahagia." },
  { src: "/images/Makan2.jpeg", width: 1080, height: 1440, title: "Kencan Manis", description: "Momen yang selalu ingin kuulang." },
  { src: "/images/Makan3.jpeg", width: 1440, height: 1080, title: "Kenyang & Bahagia", description: "Terima kasih sudah menemani hariku." },
];

const PhotoItem = ({ photo, wrapperStyle, renderDefaultPhoto, onClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{ ...wrapperStyle }}
      className="relative p-3"
    >
      <div 
        className="relative overflow-hidden rounded-[2.5rem] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.2)] hover:shadow-[0_20px_60px_-10px_rgba(236,72,153,0.4)] transition-all duration-700 bg-white dark:bg-slate-800 group border border-rose-100/50 dark:border-slate-700"
        onClick={onClick}
      >
        {/* Skeleton Screen with Shimmer */}
        {!isLoaded && (
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-rose-50 via-pink-100 to-rose-50 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800 animate-pulse flex items-center justify-center">
            <HeartIcon size={32} className="text-rose-200 animate-bounce" />
          </div>
        )}

        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          className="relative w-full overflow-hidden"
        >
          <img
            src={photo.src}
            alt={photo.title}
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
            className={`w-full h-auto block transition-all duration-1000 ease-in-out ${isLoaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-110 blur-xl'}`}
          />

          {/* Elegant Romantic Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-rose-900/90 via-pink-600/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[6px] flex flex-col justify-end p-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileHover={{ 
                opacity: 1, 
                y: 0,
                transition: { delay: 0.1, duration: 0.5, ease: "easeOut" }
              }}
              className="text-center transform"
            >
              <div className="flex justify-center items-center gap-2 mb-3">
                <div className="h-[1px] w-8 bg-gold-400/50" />
                <span className="text-gold-400 text-[10px] tracking-[0.3em] uppercase font-sans font-bold">Eternal Love</span>
                <div className="h-[1px] w-8 bg-gold-400/50" />
              </div>
              
              <h3 className="text-white font-playful font-bold text-2xl mb-3 tracking-wide drop-shadow-md">
                {photo.title}
              </h3>
              
              <p className="text-rose-50 font-elegant text-2xl italic leading-relaxed px-2">
                "{photo.description}"
              </p>
              
              <motion.div 
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                className="mt-6 h-[2px] w-24 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto opacity-60"
              />
            </motion.div>
            
            {/* Subtle floating elements on hover */}
            <div className="absolute top-6 right-6 text-white/20 group-hover:text-gold-400 transition-all duration-700 transform group-hover:rotate-12 group-hover:scale-125">
              <StarIcon size={24} />
            </div>
            <div className="absolute top-6 left-6 text-white/20 group-hover:text-rose-300 transition-all duration-700 transform group-hover:-rotate-12 group-hover:scale-125">
              <HeartIcon size={20} />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const Gallery = () => {
  const [index, setIndex] = useState(-1);

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-white to-rose-50/30 dark:from-slate-950 dark:to-slate-900/50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block px-6 py-2 rounded-full bg-rose-100 text-rose-500 text-sm font-bold mb-6 border border-rose-200 shadow-sm"
          >
            🌸 Sweetest Memories Together 🌸
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-playful font-bold text-gradient mb-8"
          >
            Galeri Kenangan Kita
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-slate-600 dark:text-slate-400 font-elegant text-2xl md:text-3xl max-w-3xl mx-auto leading-relaxed"
          >
            "Setiap foto adalah saksi bisu betapa indahnya perjalanan cinta yang kita lalui bersama."
          </motion.p>
        </div>

        <div className="glass-light rounded-[3rem] p-6 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white/50">
          <PhotoAlbum 
            layout="masonry" 
            photos={photos} 
            spacing={24}
            columns={(containerWidth) => {
              if (containerWidth < 640) return 1;
              if (containerWidth < 1024) return 2;
              return 3;
            }}
            onClick={({ index }) => setIndex(index)}
            renderPhoto={(props) => <PhotoItem {...props} onClick={() => setIndex(props.index)} />}
          />
        </div>
      </div>

      <Lightbox
        index={index}
        slides={photos.map(p => ({ src: p.src, title: p.title, description: p.description }))}
        open={index >= 0}
        close={() => setIndex(-1)}
        styles={{ 
          container: { backgroundColor: "rgba(15, 10, 10, 0.98)" },
          toolbar: { backgroundColor: "transparent" }
        }}
      />
    </section>
  );
};

const StarIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
);

const HeartIcon = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);

export default Gallery;
