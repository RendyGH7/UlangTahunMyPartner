import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, HelpCircle, ArrowRight, RefreshCcw, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

const questions = [
  {
    question: "Kapan kita pertama kali bertemu?",
    options: ["14 Februari", "14 Maret", "14 Januari", "10 Februari"],
    answer: "14 Februari",
    hint: "Pas hari kasih sayang lho!"
  },
  {
    question: "Apa makanan favorit yang sering kita makan bareng?",
    options: ["Sate", "Dimsum", "Seblak", "Bakso"],
    answer: "Dimsum",
    hint: "Yang bikin naikin mood ><"
  },
  {
    question: "Dimana tempat kencan pertama kita?",
    options: ["Mixue", "Cafe", "Bioskop", "Restoran"],
    answer: "Restoran",
    hint: "Pas bukber ituu lohhh :3"
  },
  {
    question: "Siapa yang lebih dulu bilang 'I Love You'?",
    options: ["Aku", "Kamu", "Barengan", "Belum ada"],
    answer: "Aku",
    hint: "Pas kamu ultah tahun laluuu"
  }
];

const Games = () => {
  const [currentStep, setCurrentStep] = useState(0); // 0: start, 1: quiz, 2: result
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#EC4899']
      });
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setShowHint(false);
    } else {
      setCurrentStep(2);
    }
  };

  const resetGame = () => {
    setCurrentStep(0);
    setCurrentQuestion(0);
    setScore(0);
    setShowHint(false);
  };

  return (
    <section id="games" className="py-20 max-w-4xl mx-auto px-4">
      <div className="text-center mb-12">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl md:text-6xl font-playful font-bold text-gradient mb-4"
        >
          Mini Games Romantis
        </motion.h2>
        <p className="text-slate-500 font-elegant text-xl italic">
          "Seberapa kenal kamu dengan hubungan kita inii mwehehehehe"
        </p>
      </div>

      <div className="glass rounded-3xl p-8 md:p-12 shadow-2xl min-h-[400px] flex flex-col justify-center items-center relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute -top-10 -left-10 opacity-5 rotate-12">
          <HelpCircle size={200} />
        </div>

        <AnimatePresence mode="wait">
          {currentStep === 0 && (
            <motion.div
              key="start"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="text-center"
            >
              <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <HelpCircle size={48} className="text-primary" />
              </div>
              <h3 className="text-3xl font-bold mb-4 dark:text-white">Quiz Hubungan</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-md">
                Kamuu harus jawab pertanyaan dari aku dengan benar, kalo salah aku ngambek huumm :3
              </p>
              <button 
                onClick={() => setCurrentStep(1)}
                className="px-8 py-3 bg-primary text-white rounded-full font-bold shadow-lg btn-hover flex items-center gap-2 mx-auto"
              >
                Mulai Quiz <ArrowRight size={20} />
              </button>
            </motion.div>
          )}

          {currentStep === 1 && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full max-w-md"
            >
              <div className="flex justify-between items-center mb-8">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                  Pertanyaan {currentQuestion + 1} / {questions.length}
                </span>
                <div className="flex gap-1">
                  {questions.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1.5 w-8 rounded-full transition-all duration-300 ${i <= currentQuestion ? 'bg-secondary' : 'bg-slate-200 dark:bg-slate-700'}`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-8 dark:text-white text-center">
                {questions[currentQuestion].question}
              </h3>

              <div className="grid grid-cols-1 gap-4">
                {questions[currentQuestion].options.map((option, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(option)}
                    className="p-4 rounded-2xl glass border border-slate-200 dark:border-slate-700 hover:border-secondary hover:text-secondary font-bold transition-all text-left flex justify-between items-center"
                  >
                    {option}
                    <Heart size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.button>
                ))}
              </div>

              <div className="mt-8 text-center">
                {!showHint ? (
                  <button 
                    onClick={() => setShowHint(true)}
                    className="text-sm text-slate-400 hover:text-primary underline transition-colors"
                  >
                    Butuh bantuan? Klik untuk petunjuk
                  </button>
                ) : (
                  <motion.p 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-primary italic"
                  >
                    💡 Petunjuk: {questions[currentQuestion].hint}
                  </motion.p>
                )}
              </div>
            </motion.div>
          )}

          {currentStep === 2 && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="text-center"
            >
              <div className="w-32 h-32 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <Trophy size={64} className="text-yellow-500" />
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 bg-yellow-400 rounded-full"
                />
              </div>
              <h3 className="text-3xl font-bold mb-2 dark:text-white">
                {score === questions.length ? "MWAAAAAHHHHH 🎉" : "Keren! ❤️"}
              </h3>
              <p className="text-xl text-secondary font-elegant mb-6">
                Kamu menjawab {score} dari {questions.length} dengan benar!
              </p>
              <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-sm mx-auto">
                {score === questions.length 
                  ? "YEYYYY amuuu inget semua tentang hubungan kitaa >< I'm so lucky to have you!" 
                  : "MYEEE AMUU ADA YANG LUPAA HUUMM, tapi Meskipun ada yang lupa, yang penting cinta kita nggak pernah berkurang :3"}
              </p>
              <div className="flex gap-4 justify-center">
                <button 
                  onClick={resetGame}
                  className="px-6 py-3 glass rounded-full font-bold flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                >
                  <RefreshCcw size={18} /> Ulangi
                </button>
                <button 
                  onClick={() => document.getElementById('cake').scrollIntoView({ behavior: 'smooth' })}
                  className="px-6 py-3 bg-secondary text-white rounded-full font-bold shadow-lg btn-hover"
                >
                  Tiup Lilin! 🎂
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Games;
