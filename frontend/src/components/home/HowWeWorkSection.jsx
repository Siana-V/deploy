import React from 'react';
import { motion } from 'framer-motion';

export default function HowWeWorkSection() {
  const steps = [
    { num: 1, title: 'Data', desc: 'Gathering raw info from domain sources.' },
    { num: 2, title: 'Analysis', desc: 'Deep EDA and pattern recognition.' },
    { num: 3, title: 'Prediction', desc: 'Building robust forecasting models.' },
    { num: 4, title: 'Explainability', desc: 'Interpreting AI for human trust.' },
    { num: 5, title: 'Decision', desc: 'Actionable insights for growth.' }
  ];

  return (
    <section className="py-24 bg-[#F8FAFC] dark:bg-white/5 border-t border-gray-100 dark:border-white/10 transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16">
          <h4 className="text-[#185FA5] dark:text-blue-300 text-xs font-bold uppercase tracking-widest mb-3 text-center md:text-left">PROCESS</h4>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#042C53] dark:text-white mb-4 text-center md:text-left">How we work</h2>
          <p className="text-[#185FA5] dark:text-blue-200 text-lg max-w-2xl text-center md:text-left mx-auto md:mx-0">A repeatable, proven 5-step process from raw data to decision-ready AI.</p>
        </div>

        <div className="relative mt-20">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[28px] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#185FA5]/30 to-transparent dark:via-blue-500/30"></div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="flex flex-col items-center text-center relative"
              >
                <div className="w-14 h-14 rounded-full bg-[#185FA5] text-white flex items-center justify-center text-xl font-bold shadow-lg shadow-[#185FA5]/20 mb-6 z-10">
                  {step.num}
                </div>
                <h3 className="text-sm font-bold text-[#042C53] dark:text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-[200px]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
