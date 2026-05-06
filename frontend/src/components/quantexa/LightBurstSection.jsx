import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Discover',
    desc: 'We audit your data landscape, goals, and infrastructure to build a clear, prioritised roadmap.'
  },
  {
    num: '02',
    title: 'Analyse',
    desc: 'Our analysts clean, interrogate, and model your data using proven statistical techniques.'
  },
  {
    num: '03',
    title: 'Strategise',
    desc: 'A co-created data strategy aligned to your KPIs, with a concrete implementation timeline.'
  },
  {
    num: '04',
    title: 'Deliver',
    desc: 'Live dashboards, models, and full documentation — yours to own and operate from day one.'
  }
];

export default function LightBurstSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-200px" });

  return (
    <section className="w-full bg-transparent pt-[160px] pb-16 overflow-hidden" ref={containerRef}>
       <div className="container mx-auto px-6 max-w-7xl">
          
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
             <h2 className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#172554] bg-clip-text text-transparent text-base font-bold uppercase tracking-[0.4em] mb-5">HOW WE WORK</h2>
             <h3 className="text-black font-heading text-4xl md:text-5xl lg:text-[4rem] font-black mb-6 leading-[1.1]">
               Our Four-Step Process
             </h3>
             <p className="text-gray-600 text-base md:text-lg font-medium max-w-2xl mx-auto">A clear, structured approach that takes you from scattered data to confident decisions.</p>
          </motion.div>
          
          <div className="relative pt-12 pb-32 hidden md:block">
             {/* Track Background Wrapper */}
             <div className="absolute top-[44px] left-[12.5%] right-[12.5%] h-[3px] bg-[#B5D4F4]/30 rounded-full overflow-hidden">
                {/* Slow smooth fill */}
                <motion.div
                   className="h-full w-full origin-left"
                   style={{
                     background: 'linear-gradient(to right, #1E3A8A, #1D4ED8, #60A5FA)',
                   }}
                   initial={{ scaleX: 0 }}
                   animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                   transition={{ delay: 0.3, duration: 2, ease: "easeInOut" }}
                />
             </div>

             {/* Nodes */}
             <div className="relative z-10 flex justify-between">
                {steps.map((step, index) => {
                  const nodeDelay = index === 0 ? 0.3 : index === 1 ? 1.0 : index === 2 ? 1.6 : 2.3;

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 24 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: nodeDelay, duration: 0.5, ease: "easeOut" }}
                      className="flex flex-col items-center w-1/4 relative group text-center"
                    >
                       {/* Circle */}
                       <div className="mb-6 shrink-0 relative">
                          {/* Outer glow ring */}
                          <div className="absolute inset-0 rounded-full scale-[1.35] bg-gradient-to-br from-[#1E3A8A]/20 to-[#3B82F6]/20 blur-sm" />
                          {/* Main circle */}
                          <div className="relative w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm text-white"
                            style={{
                              background: 'linear-gradient(135deg, #1E3A8A 0%, #1D4ED8 60%, #60A5FA 100%)',
                              boxShadow: '0 0 18px rgba(29,78,216,0.55), inset 0 1px 0 rgba(255,255,255,0.25)',
                              border: '1.5px solid rgba(255,255,255,0.3)',
                            }}
                          >
                            {step.num}
                          </div>
                       </div>

                       {/* Text Content */}
                       <div className="px-4">
                          <h3 className="text-sm lg:text-base font-heading font-bold text-black mb-1.5">{step.title}</h3>
                          <p className="text-gray-700 text-base leading-relaxed" style={{ textWrap: 'balance' }}>{step.desc}</p>
                       </div>
                    </motion.div>
                  );
                })}
             </div>
          </div>

          {/* Mobile version (vertical) */}
          <div className="md:hidden flex flex-col gap-16 relative pt-8">
             {/* Track Background Wrapper */}
             <div className="absolute left-[30px] top-16 bottom-16 w-2 bg-[#B5D4F4]/30 rounded-full flex flex-col">
                <motion.div className="w-full h-1/3 bg-gradient-to-b from-[#1E3A8A] to-[#1D4ED8] origin-top"
                   initial={{ scaleY: 0 }}
                   animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                   transition={{ delay: 0.2, duration: 0.5, type: "spring", bounce: 0.15 }}
                />
                <motion.div className="w-full h-1/3 bg-[#1D4ED8] origin-top"
                   initial={{ scaleY: 0 }}
                   animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                   transition={{ delay: 0.9, duration: 0.5, type: "spring", bounce: 0.15 }}
                />
                <motion.div className="w-full h-1/3 bg-gradient-to-b from-[#1D4ED8] to-[#172554] origin-top"
                   initial={{ scaleY: 0 }}
                   animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                   transition={{ delay: 1.6, duration: 0.5, type: "spring", bounce: 0.15 }}
                />
             </div>
             
             {steps.map((step, index) => {
               const nodeDelay = index === 0 ? 0 : index === 1 ? 0.6 : index === 2 ? 1.3 : 2.0;
               return (
                 <div key={index} className="flex items-start gap-10 relative z-10">
                    <motion.div 
                       initial={{ scale: 0.5, opacity: 0, backgroundColor: "#E5E7EB", color: "#6B7280" }}
                       animate={isInView ? { scale: 1, opacity: 1, backgroundColor: "#1D4ED8", color: "#FFFFFF" } : {}}
                       transition={{ delay: nodeDelay, duration: 0.3, type: "spring", bounce: 0.4 }}
                       className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl shadow-[0_0_20px_rgba(29,78,216,0.4)] ring-8 ring-[#D1DDED] shrink-0"
                    >
                       {step.num}
                    </motion.div>
                    <motion.div
                       initial={{ opacity: 0, x: -20 }}
                       animate={isInView ? { opacity: 1, x: 0 } : {}}
                       transition={{ delay: nodeDelay + 0.1, duration: 0.3 }}
                       className="pt-2"
                    >
                       <h3 className="text-2xl sm:text-3xl font-bold text-black mb-3">{step.title}</h3>
                       <p className="text-gray-700 text-base sm:text-lg leading-relaxed font-medium">{step.desc}</p>
                    </motion.div>
                 </div>
               );
             })}
          </div>

       </div>
    </section>
  );
}
