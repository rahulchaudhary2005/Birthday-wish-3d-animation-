import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles, Mail } from "lucide-react";

const IMAGES = [
  "/images/romantic-1.jpg",
  "/images/romantic-2.jpg",
  "/images/romantic-3.jpg",
  "/images/romantic-4.jpg",
  "/images/romantic-5.jpg",
];

export default function Home() {
  const [introFinished, setIntroFinished] = useState(false);
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Cinematic intro timer
    const timer = setTimeout(() => {
      setIntroFinished(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Countdown logic to March 12
    const calculateCountdown = () => {
      const now = new Date();
      let target = new Date(now.getFullYear(), 2, 12); // March is 2 (0-indexed)
      
      // If March 12 has passed this year, look at next year
      if (now.getTime() > target.getTime() + 24 * 60 * 60 * 1000) {
        target = new Date(now.getFullYear() + 1, 2, 12);
      }

      const diff = target.getTime() - now.getTime();
      
      if (diff > 0) {
        setCountdown({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60)
        });
      }
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const triggerFireworks = () => {
    setShowFireworks(true);
    
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#ffb4c8', '#ffd700', '#ff6b81']
      }));
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#ffb4c8', '#ffd700', '#ff6b81']
      }));
    }, 250);
  };

  const handleEnvelopeClick = () => {
    setEnvelopeOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden text-foreground">
      
      {/* Animated Background Stars */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 animated-stars" />
        <div className="absolute inset-0 animated-hearts" />
      </div>

      {/* Cinematic Intro */}
      <AnimatePresence>
        {!introFinished && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          >
            <motion.h1 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="font-serif text-4xl md:text-6xl text-center text-glow-gold text-white tracking-widest px-4"
            >
              A Cinematic Love Story<br/>
              <span className="font-script text-primary text-5xl md:text-7xl mt-4 block">For Riya Singh 💖</span>
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: introFinished ? 1 : 0 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20"
      >
        
        {/* Header Section */}
        <header className="text-center mb-16 space-y-4">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 4.5, duration: 1 }}
          >
            <h1 className="font-script text-6xl md:text-8xl text-primary text-glow mb-2">
              Happy Birthday
            </h1>
            <h2 className="font-serif text-4xl md:text-6xl text-white font-medium tracking-wider">
              Riya Singh
            </h2>
            <div className="flex items-center justify-center gap-4 mt-6">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-secondary"></div>
              <span className="font-sans text-secondary text-glow-gold tracking-[0.3em] uppercase text-sm">
                12 March
              </span>
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-secondary"></div>
            </div>
          </motion.div>
        </header>

        {/* Countdown Timer */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 5, duration: 1 }}
          className="glass-panel rounded-3xl p-6 md:p-8 mb-20 max-w-2xl w-full"
        >
          <h3 className="font-serif text-center text-xl text-primary/80 mb-6 uppercase tracking-widest">
            The Magic Begins In
          </h3>
          <div className="flex justify-center gap-4 md:gap-8">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Minutes', value: countdown.minutes },
              { label: 'Seconds', value: countdown.seconds }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="text-3xl md:text-5xl font-light font-serif text-white mb-2 tabular-nums">
                  {item.value.toString().padStart(2, '0')}
                </div>
                <div className="text-xs md:text-sm text-primary/60 uppercase tracking-widest">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 3D Image Carousel */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 5.5, duration: 1 }}
          className="relative w-full max-w-4xl h-[400px] mb-20 perspective-1000"
        >
          <div className="absolute inset-0 flex items-center justify-center transform-style-3d animate-spin-slow">
            {IMAGES.map((src, i) => {
              const angle = (i / IMAGES.length) * 360;
              const radius = 250;
              
              return (
                <div
                  key={i}
                  className="absolute w-[200px] h-[300px] rounded-2xl overflow-hidden glass-panel"
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                    backfaceVisibility: 'hidden'
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                  <img 
                    src={src} 
                    alt={`Memory ${i + 1}`} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 border-[1px] border-white/20 rounded-2xl z-20" />
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Special Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 6, duration: 1 }}
          className="mb-20 relative z-20"
        >
          <button
            onClick={triggerFireworks}
            className="group relative px-8 py-4 bg-transparent border-none outline-none cursor-pointer"
            data-testid="button-forever"
          >
            <div className="absolute inset-0 glass-panel rounded-full group-hover:scale-105 transition-transform duration-300"></div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 blur-md group-hover:blur-xl transition-all duration-300"></div>
            <div className="relative flex items-center gap-3 text-white font-serif text-xl tracking-wider">
              <Sparkles className="w-5 h-5 text-secondary" />
              Will You Stay Forever? 💍
              <Heart className="w-5 h-5 text-primary group-hover:fill-primary transition-colors" />
            </div>
          </button>
        </motion.div>

      </motion.div>

      {/* Secret Envelope Interaction */}
      <AnimatePresence>
        {introFinished && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 7, type: "spring", stiffness: 200, damping: 20 }}
            className="fixed bottom-8 right-8 z-40"
          >
            <button
              onClick={handleEnvelopeClick}
              className="w-16 h-16 rounded-full glass-panel flex items-center justify-center heart-glow hover:scale-110 transition-transform cursor-pointer"
              data-testid="button-envelope"
            >
              <Mail className="w-8 h-8 text-primary" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Letter Modal */}
      <AnimatePresence>
        {envelopeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md bg-black/40"
          >
            <div className="absolute inset-0" onClick={() => setEnvelopeOpen(false)} />
            
            <motion.div
              initial={{ y: 50, scale: 0.9, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 20, scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg glass-panel rounded-3xl p-8 md:p-12 overflow-hidden"
              data-testid="modal-letter"
            >
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary/40 rounded-tl-3xl m-4" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary/40 rounded-br-3xl m-4" />
              
              <div className="relative z-10 text-center mb-8">
                <Heart className="w-12 h-12 text-primary mx-auto mb-4 fill-primary/20 heart-glow" />
                <h3 className="font-script text-4xl text-white text-glow">My Dearest Riya,</h3>
              </div>

              <div className="space-y-6 font-serif text-lg md:text-xl text-white/90 leading-relaxed max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
                <p className="typewriter-text inline-block">
                  Happy Birthday to the most beautiful soul...
                </p>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3.5, duration: 2 }}
                  className="space-y-6"
                >
                  <p>
                    From the moment you entered my life, everything turned into a masterpiece. Your smile is my favorite sunrise, and your eyes hold all the stars of the midnight sky.
                  </p>
                  <p>
                    Today isn't just about celebrating the day you were born; it's about celebrating the light you bring to this world, and especially to my life.
                  </p>
                  <p>
                    May this year bring you as much joy, magic, and endless love as you give to everyone around you.
                  </p>
                  
                  <div className="pt-8 text-right font-script text-3xl text-primary text-glow">
                    Forever Yours,
                    <br />
                    <span className="text-xl font-serif text-white/70">Always</span>
                  </div>
                </motion.div>
              </div>

              <button 
                onClick={() => setEnvelopeOpen(false)}
                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
                data-testid="button-close-letter"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{__html: `
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .animate-spin-slow {
          animation: spin 20s linear infinite;
        }
        @keyframes spin {
          from { transform: rotateY(0deg); }
          to { transform: rotateY(360deg); }
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 180, 200, 0.3);
          border-radius: 4px;
        }
        .animated-stars {
          background: radial-gradient(circle 1px at 20% 30%, #ffb4c8, rgba(255,180,200,0)),
                      radial-gradient(circle 1px at 60% 70%, #ffd700, rgba(255,215,0,0)),
                      radial-gradient(circle 1px at 50% 50%, #ffffff, rgba(255,255,255,0)),
                      radial-gradient(circle 1px at 80% 10%, #ffb4c8, rgba(255,180,200,0)),
                      radial-gradient(circle 1px at 10% 90%, #ffd700, rgba(255,215,0,0));
          background-size: 200% 200%, 250% 250%, 300% 300%, 200% 200%, 250% 250%;
          animation: twinkle 5s ease-in-out infinite;
        }
        .animated-hearts {
          opacity: 0.05;
          font-size: 100px;
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
      `}} />
    </div>
  );
}