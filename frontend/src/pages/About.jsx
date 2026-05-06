import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="pt-24 pb-24 bg-white dark:bg-[#042C53] transition-colors duration-300"
    >
      <div className="container mx-auto px-6 max-w-4xl mt-16">
        <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-[#042C53] dark:text-white mb-8 text-center">About Prodlytics</h1>
        
        <div className="bg-[#F8FAFC] dark:bg-white/5 rounded-3xl p-8 md:p-12 border border-[#E2E8F0] dark:border-white/10 shadow-sm mb-16">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-[#185FA5] dark:text-blue-300 font-bold text-sm uppercase tracking-widest mb-2">Company Overview</h3>
              <p className="text-gray-700 dark:text-gray-200 leading-relaxed font-medium">Prodlytics is an AI & Data Science consultancy focused on transforming healthcare and financial systems through intelligent, ethical, and explainable data solutions.</p>
            </div>
            <div>
              <ul className="space-y-4">
                <li className="flex justify-between border-b border-gray-200 dark:border-white/10 pb-2">
                  <span className="text-gray-500 dark:text-gray-400 font-semibold text-sm">Founders</span>
                  <span className="text-[#042C53] dark:text-white font-bold">Krupa M, Spoorthi Gowda</span>
                </li>
                <li className="flex justify-between border-b border-gray-200 dark:border-white/10 pb-2">
                  <span className="text-gray-500 dark:text-gray-400 font-semibold text-sm">Founded Year</span>
                  <span className="text-[#042C53] dark:text-white font-bold">2026</span>
                </li>
                <li className="flex justify-between border-b border-gray-200 dark:border-white/10 pb-2">
                  <span className="text-gray-500 dark:text-gray-400 font-semibold text-sm">Location</span>
                  <span className="text-[#042C53] dark:text-white font-bold">Bangalore, India</span>
                </li>
                <li className="flex justify-between border-b border-gray-200 dark:border-white/10 pb-2">
                  <span className="text-gray-500 dark:text-gray-400 font-semibold text-sm">Incubation</span>
                  <span className="text-[#042C53] dark:text-white font-bold text-right">Christ University<br/>Incubation Centre</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white dark:bg-white/10 p-8 rounded-2xl shadow-sm border border-[#E2E8F0] dark:border-white/10">
              <h3 className="text-xl font-bold text-[#042C53] dark:text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#E6F1FB] dark:bg-blue-500/20 text-[#185FA5] dark:text-blue-300 flex items-center justify-center text-sm">🎯</span> Vision
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                To become a globally trusted AI consultancy that transforms healthcare and financial systems through intelligent, ethical, and explainable data solutions, driving sustainable and inclusive growth.
              </p>
            </div>
            <div className="bg-[#042C53] dark:bg-white/20 p-8 rounded-2xl shadow-lg shadow-[#042C53]/20">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center text-sm">🚀</span> Mission
              </h3>
              <p className="text-blue-100 text-sm leading-relaxed">
                To deliver AI-powered and data-driven solutions that enable healthcare and BFSI organizations to make accurate, transparent, and impactful decisions while aligning with global sustainability goals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default About
