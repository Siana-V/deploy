import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const contentParams = [
  {
    id: 1,
    title: 'WHY CHOOSE US?',
    points: ['Clarity at Every Level', 'We translate complex datasets into clean executive dashboards and reports that drive confident, fast decision-making.'],
    visual: 'bg-gradient-to-br from-blue-900 to-accent-indigo',
    overlayText: 'Actionable Insights',
  },
  {
    id: 2,
    title: 'Evidence, Not Assumption',
    points: ['Validated Methodology', 'Quantitative Rigidity', 'Transparent Results'],
    visual: 'bg-[url("https://images.unsplash.com/photo-1543286386-713bcd534007?q=80&w=2670&auto=format&fit=crop")] bg-cover bg-center',
    overlayText: 'Every recommendation is statistically validated. We show our working — always. No black boxes, no guesswork, no inflated promises.',
  },
  {
    id: 3,
    title: 'Built For Growth',
    points: ['Scalable Infrastructure', 'Designed to grow with your ambition'],
    visual: 'bg-gradient-to-bl from-accent-indigo to-[#0A0620]',
    overlayText: 'Whether you are building your first pipeline or scaling enterprise analytics, our solutions are designed to grow with your ambition.',
  }
];

export default function PinnedSection() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: '+=300%',
      pin: true,
      onUpdate: (self) => {
        // Quantize progress to discrete states based on number of items
        const index = Math.min(
          contentParams.length - 1,
          Math.floor(self.progress * contentParams.length)
        );
        setActiveIndex(index);
      }
    });

    return () => st.kill();
  }, []);

  const currentContent = contentParams[activeIndex];

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden flex items-center">
      
      <div className="container mx-auto px-6 h-[80vh] flex flex-col md:flex-row gap-12 items-center">
        
        {/* Left Side: Text Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center h-full relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentContent.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute left-0 top-1/4 w-full"
            >
              <h3 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
                {currentContent.title}
              </h3>
              <div className="flex flex-col gap-6">
                {currentContent.points.map((pt, i) => (
                  <div key={i} className="flex flex-row items-start gap-4">
                     <span className="text-blue-400 font-bold text-2xl mt-[-4px]">›</span>
                     <p className="text-white/80 text-xl font-medium">{pt}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side: Imagery/UI Card */}
        <div className="w-full md:w-1/2 h-full flex items-center justify-center relative">
          <div className="relative w-full aspect-[4/5] md:aspect-square max-h-[600px] rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white glass-bg bg-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentContent.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className={`absolute inset-0 ${currentContent.visual}`}
              />
            </AnimatePresence>

            {/* Photo Overlay with translucent white theme for specific cards if requested */}
            {currentContent.id === 2 && (
               <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
            )}

            {/* Large Translucent Overlay Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`tag-${currentContent.id}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute inset-x-0 bottom-0 p-8 pb-10 bg-white/40 backdrop-blur-2xl border-t border-white"
              >
                <p className="text-black font-medium text-lg leading-relaxed">
                  {currentContent.overlayText}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
