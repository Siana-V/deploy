import React from 'react';
import { motion } from 'framer-motion';

export default function ProblemSolutionSection() {
  return (
    <section className="py-24 bg-white dark:bg-[#042C53] relative transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* About Snapshot */}
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block bg-[#E6F1FB] dark:bg-white/5 text-[#185FA5] dark:text-blue-300 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border border-[#B5D4F4] dark:border-white/10"
          >
            About Snapshot
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-heading font-bold text-[#042C53] dark:text-white mb-6"
          >
            Prodlytics is an AI & Data Science consultancy based in Bangalore.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 dark:text-gray-300 text-lg"
          >
            Incubated by Christ University, we specialize in delivering high-impact, transparent data solutions tailored for complex industries.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-stretch">
          
          {/* Problem We Solve */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#F8FAFC] dark:bg-white/5 p-10 rounded-3xl border border-gray-100 dark:border-white/10 shadow-sm h-full"
          >
            <h3 className="text-2xl font-bold text-[#042C53] dark:text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center text-sm">!</span>
              The Problem We Solve
            </h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Healthcare Inefficiencies</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">High readmission rates, delayed patient care, and lack of predictive insights leading to operational strain.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">BFSI Risks</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Undetected fraud patterns and poor credit decision-making resulting in significant financial losses.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Lack of Trust in AI</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">"Black-box" algorithms that regulators and stakeholders cannot interpret or trust.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Fragmented Data</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Disconnected data sources that prevent a unified view and hinder real-time decision-making.</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Our Solutions */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#042C53] dark:bg-white/10 p-10 rounded-3xl text-white shadow-xl shadow-[#042C53]/20 dark:shadow-none h-full"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center text-sm">✓</span>
              Our Solutions
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors text-center md:text-left">
                <div className="text-3xl mb-3">📈</div>
                <h4 className="font-semibold text-lg mb-2">Predictive Analytics</h4>
                <p className="text-blue-100 text-sm leading-relaxed">Forecast risks and outcomes before they occur.</p>
              </div>
              <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors text-center md:text-left">
                <div className="text-3xl mb-3">🔍</div>
                <h4 className="font-semibold text-lg mb-2">Explainable AI</h4>
                <p className="text-blue-100 text-sm leading-relaxed">Transparent models that ensure ethical compliance.</p>
              </div>
              <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors text-center md:text-left">
                <div className="text-3xl mb-3">🛡️</div>
                <h4 className="font-semibold text-lg mb-2">Risk Detection</h4>
                <p className="text-blue-100 text-sm leading-relaxed">Real-time intelligent anomaly and fraud detection.</p>
              </div>
              <div className="bg-white/10 p-5 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors text-center md:text-left">
                <div className="text-3xl mb-3">📊</div>
                <h4 className="font-semibold text-lg mb-2">Dashboards</h4>
                <p className="text-blue-100 text-sm leading-relaxed">Actionable, real-time intelligence for decision-makers.</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
