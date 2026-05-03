import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Calendar, Heart, Camera, MapPin, Music } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const events = [
  {
    date: "14 Februari 2025",
    title: "Pertemuan Pertama",
    description: "Hari dimana semua cerita indah ini dimulai. Masih ingat kita ketemu dimana?",
    icon: <Calendar className="text-white" />,
    color: "bg-blue-500"
  },
  {
    date: "23 Maret 2025",
    title: "Kencan Pertama",
    description: "Kita Bukber terus ngobrol berjam-jam tanpa henti aaaa ><",
    icon: <Heart className="text-white" />,
    color: "bg-pink-500"
  },
  {
    date: "17 November",
    title: "Hari Ulang Tahun akuuu",
    description: "Amuuu mau surprise in aku tapi ga jadi karna aku jemput mwehehehe",
    icon: <MapPin className="text-white" />,
    color: "bg-purple-500"
  },
  {
    date: "31 Desember 2025 - 1 Januari 2026",
    title: "Malam Tahun Baru",
    description: "Kita Main dari sore trus double date sama temen ku, trus ke rumah ku sampe jam 1 malem",
    icon: <Music className="text-white" />,
    color: "bg-indigo-500"
  },
  {
    date: "Hari Ini",
    title: "Ulang Tahunmu!",
    description: "Satu tahun lagi kita lewati bersama. Dan masih banyak tahun-tahun indah di depan dan selama nyaaaa.",
    icon: <Camera className="text-white" />,
    color: "bg-red-500"
  }
];

const Timeline = () => {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Line animation
      gsap.fromTo(lineRef.current, 
        { scaleY: 0 },
        { 
          scaleY: 1, 
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top center",
            end: "bottom center",
            scrub: true
          }
        }
      );

      // Card animations
      gsap.utils.toArray('.timeline-card').forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, x: i % 2 === 0 ? -100 : 100 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="timeline" className="py-20 overflow-hidden" ref={containerRef}>
      <div className="text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl md:text-6xl font-playful font-bold text-gradient mb-4"
        >
          Perjalanan Cinta Kita
        </motion.h2>
        <p className="text-slate-500 font-elegant text-xl italic">
          "Setiap detik bersamamu adalah anugerah..."
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto px-4">
        {/* Center Line */}
        <div 
          ref={lineRef}
          className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-accent origin-top hidden md:block"
          style={{ transform: 'translateX(-50%)' }}
        />

        <div className="space-y-12 md:space-y-24">
          {events.map((event, index) => (
            <div key={index} className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              {/* Content */}
              <div className="w-full md:w-1/2 px-4 md:px-12 timeline-card">
                <div className="glass p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border-b-4 border-secondary/20">
                  <span className={`inline-block px-4 py-1 rounded-full text-xs font-bold text-white mb-4 ${event.color}`}>
                    {event.date}
                  </span>
                  <h3 className="text-2xl font-bold mb-3 dark:text-white">{event.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Icon Circle */}
              <div className="relative z-10 my-6 md:my-0">
                <motion.div 
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  className={`w-12 h-12 rounded-full ${event.color} flex items-center justify-center shadow-lg border-4 border-white dark:border-slate-900 transition-transform duration-500`}
                >
                  {event.icon}
                </motion.div>
              </div>

              {/* Spacer */}
              <div className="hidden md:block w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
