import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

// Components
import SplashScreen from './components/SplashScreen'
import Hero from './components/Hero'
import Gallery from './components/Gallery'
import WishSection from './components/WishSection'
import Timeline from './components/Timeline'
import Games from './components/Games'
import MusicPlayer from './components/MusicPlayer'
import CountdownTimer from './components/Countdown'
import { FloatingHearts, Balloons } from './components/InteractiveEffects'
import VirtualCake from './components/VirtualCake'
import LoveMeter from './components/LoveMeter'

function App() {
  const [loading, setLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  const particlesInit = useCallback(async engine => {
    await loadSlim(engine);
  }, []);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true'
    setDarkMode(isDark)
    if (isDark) document.documentElement.classList.add('dark')

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    localStorage.setItem('darkMode', newMode)
    if (newMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const particlesConfig = {
    fullScreen: { enable: false },
    background: { color: { value: "transparent" } },
    fpsLimit: 60,
    interactivity: {
      events: {
        onClick: { enable: true, mode: "push" },
        onHover: { enable: true, mode: "repulse" },
        resize: true,
      },
      modes: {
        push: { quantity: 4 },
        repulse: { distance: 100, duration: 0.4 },
      },
    },
    particles: {
      color: { value: darkMode ? "#A855F7" : "#EC4899" },
      links: {
        color: darkMode ? "#A855F7" : "#EC4899",
        distance: 150,
        enable: true,
        opacity: 0.2,
        width: 1,
      },
      move: {
        direction: "none",
        enable: true,
        outModes: { default: "bounce" },
        random: false,
        speed: 1,
        straight: false,
      },
      number: {
        density: { enable: true, area: 800 },
        value: 40,
      },
      opacity: { value: 0.3 },
      shape: { type: "circle" },
      size: { value: { min: 1, max: 3 } },
    },
    detectRetina: true,
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      <AnimatePresence>
        {loading ? (
          <SplashScreen onFinish={() => setLoading(false)} />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative"
          >
            {/* Background Particles */}
            <div className="fixed inset-0 pointer-events-none z-0">
              <Particles
                id="tsparticles"
                init={particlesInit}
                options={particlesConfig}
                className="w-full h-full"
              />
            </div>

            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 glass px-6 py-4 flex justify-between items-center">
              <motion.h1 
                whileHover={{ scale: 1.05 }}
                className="text-2xl font-playful font-bold text-gradient cursor-pointer"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                HBD My Bububbb! ❤️
              </motion.h1>
              
              <div className="flex items-center gap-4">
                <button 
                  onClick={toggleDarkMode}
                  className="p-3 rounded-full glass btn-hover text-xl shadow-lg border border-white/20"
                  aria-label="Toggle Dark Mode"
                >
                  {darkMode ? '🌙' : '☀️'}
                </button>
              </div>
            </nav>

            {/* Main Content */}
            <main className="relative z-10">
              <Hero />
              
              <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-32">
                <CountdownTimer />
                <Gallery />
                <Timeline />
                <WishSection />
                <Games />
                <VirtualCake />
                <LoveMeter />
              </div>

              {/* Footer */}
              <footer className="py-12 text-center glass mt-32">
                <p className="text-xl font-elegant text-secondary mb-2">Dibuat dengan segenap cinta ❤️</p>
                <p className="text-sm text-slate-400">© 2026 - Selamanya Milikmu</p>
              </footer>
            </main>

            {/* Floating UI Elements */}
            <MusicPlayer />
            <FloatingHearts />
            <Balloons />

            {/* Scroll Top Button */}
            <AnimatePresence>
              {showScrollTop && (
                <motion.button
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="fixed bottom-6 right-6 z-50 p-4 bg-primary text-white rounded-full shadow-2xl btn-hover"
                >
                  ↑
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
