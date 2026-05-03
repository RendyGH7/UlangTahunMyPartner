import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipForward, SkipBack, Heart } from 'lucide-react';
import ReactPlayer from 'react-player/youtube';

const playlist = [
  {
    title: "Surat Cinta Untuk Starla",
    artist: "Virgoun",
    url: "https://youtu.be/FocFked1TbQ?si=ZwigWJrXtslZJEoN",
    cover: "https://images.genius.com/e637e4f5f77d14cc47cdd47988449558.1000x1000x1.png"
  },
  {
    title: "I Love U So Much",
    artist: "Ysabelle",
    url: "https://youtu.be/bS9eXS6VucU?si=i5kncGnJrZ8a5QNN",
    cover: "https://open.spotify.com/intl-id/track/3VFMHnXNWGPq9HhEG2ALPk"
  },
  {
    title: "I Love U 3000",
    artist: "Stephanie Poetri",
    url: "https://youtu.be/EBHOXV1ihus?si=QoLw8WKuvSR_AlsK",
    cover: "https://www.medcom.id/hiburan/musik/nN9w5V5k-kebahagiaan-stephanie-poetri-usai-lagu-i-love-you-3-000-viral"
  },
  {
    title: "Can't Help Falling in Love",
    artist: "Elvis Presley",
    url: "https://youtu.be/MqazV4hbu8E?si=jcx1YaLTwV2I8clP",
    cover: "https://www.medcom.id/hiburan/musik/nN9w5V5k-kebahagiaan-stephanie-poetri-usai-lagu-i-love-you-3-000-viral"
  }
];

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrack((prev) => (prev + 1) % playlist.length);
  };

  const handlePrev = () => {
    setCurrentTrack((prev) => (prev - 1 + playlist.length) % playlist.length);
  };

  if (!isMounted) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Hidden Player */}
      <div className="hidden">
        <ReactPlayer
          url={playlist[currentTrack].url}
          playing={isPlaying}
          onEnded={handleNext}
          width="0"
          height="0"
        />
      </div>

      <motion.div 
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="glass p-4 rounded-3xl shadow-2xl flex items-center gap-4 border border-white/30 max-w-[300px]"
      >
        <motion.div 
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-secondary/30 flex-shrink-0"
        >
          <img src={playlist[currentTrack].cover} alt="cover" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full shadow-inner" />
          </div>
        </motion.div>

        <div className="flex-1 overflow-hidden">
          <h4 className="text-sm font-bold truncate dark:text-white">{playlist[currentTrack].title}</h4>
          <p className="text-xs text-slate-500 truncate mb-2">{playlist[currentTrack].artist}</p>
          
          <div className="flex items-center gap-3">
            <button onClick={handlePrev} className="text-slate-400 hover:text-secondary transition-colors">
              <SkipBack size={16} />
            </button>
            <button 
              onClick={togglePlay} 
              className="w-8 h-8 bg-secondary text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
            >
              {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-1" />}
            </button>
            <button onClick={handleNext} className="text-slate-400 hover:text-secondary transition-colors">
              <SkipForward size={16} />
            </button>
          </div>
        </div>

        {/* Floating Heart when playing */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: -50, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-4 right-4 text-secondary"
            >
              <Heart size={16} fill="currentColor" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default MusicPlayer;
