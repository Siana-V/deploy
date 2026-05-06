import React from 'react'
import { motion } from 'framer-motion'

const CaseStudy = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="pt-24 pb-24 bg-white"
    >
      <div className="container mx-auto px-6 max-w-6xl mt-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-[#042C53] mb-4">Case Studies</h1>
          <p className="text-[#185FA5] text-lg max-w-2xl mx-auto">Real-world impact driven by explainable AI and data analytics.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Healthcare Case Study */}
          <div className="bg-[#F8FAFC] rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-sm flex flex-col h-full hover:shadow-md transition-shadow">
            <div className="bg-[#185FA5] p-8 text-white relative">
              <h3 className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-2">HEALTHCARE</h3>
              <h2 className="text-2xl font-bold mb-4">Patient Readmission Prediction</h2>
              <p className="text-sm text-blue-50 leading-relaxed mb-6">
                Predictive model identifies high-risk patients early, enabling timely intervention and reducing costly readmissions.
              </p>
              <div className="absolute top-8 right-8 text-4xl opacity-20">🏥</div>
            </div>
            <div className="p-8 bg-white flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-[#042C53] font-bold text-sm mb-3">The Challenge</h4>
                <p className="text-gray-600 text-sm mb-6">High patient readmission rates were causing operational bottlenecks and increasing overall healthcare costs.</p>
                <h4 className="text-[#042C53] font-bold text-sm mb-3">The Solution</h4>
                <p className="text-gray-600 text-sm mb-6">We deployed an explainable predictive model utilizing EHR data to flag patients at risk of readmission within 30 days.</p>
              </div>
              <div className="mt-auto border-t border-gray-100 pt-6">
                <div className="flex items-center gap-4">
                  <div className="text-4xl font-extrabold text-[#185FA5]">-31%</div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Readmission<br/>Rate Reduction</div>
                </div>
              </div>
            </div>
          </div>

          {/* BFSI Case Study */}
          <div className="bg-[#F8FAFC] rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-sm flex flex-col h-full hover:shadow-md transition-shadow">
            <div className="bg-[#042C53] p-8 text-white relative">
              <h3 className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-2">BFSI</h3>
              <h2 className="text-2xl font-bold mb-4">Intelligent Fraud Detection</h2>
              <p className="text-sm text-blue-100 leading-relaxed mb-6">
                Real-time anomaly detection flags suspicious transactions, reducing financial losses for banking clients.
              </p>
              <div className="absolute top-8 right-8 text-4xl opacity-20">💳</div>
            </div>
            <div className="p-8 bg-white flex-1 flex flex-col justify-between">
              <div>
                <h4 className="text-[#042C53] font-bold text-sm mb-3">The Challenge</h4>
                <p className="text-gray-600 text-sm mb-6">Legacy rule-based systems were failing to catch sophisticated fraud attempts, leading to high false positives and financial loss.</p>
                <h4 className="text-[#042C53] font-bold text-sm mb-3">The Solution</h4>
                <p className="text-gray-600 text-sm mb-6">We implemented an intelligent anomaly detection system using advanced machine learning, integrated seamlessly into the transaction pipeline.</p>
              </div>
              <div className="mt-auto border-t border-gray-100 pt-6">
                <div className="flex items-center gap-4">
                  <div className="text-4xl font-extrabold text-[#185FA5]">98.4%</div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Model Detection<br/>Accuracy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default CaseStudy
