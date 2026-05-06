import React from 'react'
import { motion } from 'framer-motion'
import HowWeWorkSection from '../components/home/HowWeWorkSection'

const Solutions = () => {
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
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-[#042C53] mb-4">Technology & Workflow</h1>
          <p className="text-[#185FA5] text-lg max-w-2xl mx-auto">Built on robust, industry-standard technology to deliver transparent and reliable AI.</p>
        </div>

        <div className="bg-[#F8FAFC] rounded-3xl p-10 md:p-16 border border-[#E2E8F0] shadow-sm mb-16">
          <h2 className="text-3xl font-bold text-[#042C53] mb-10 text-center">Our Technology Stack</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
              <div className="text-4xl mb-4">🐍</div>
              <h4 className="font-bold text-[#042C53] mb-2">Python</h4>
              <p className="text-xs text-gray-500">The core language powering our predictive models and data logic.</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
              <div className="text-4xl mb-4">📓</div>
              <h4 className="font-bold text-[#042C53] mb-2">Jupyter Notebook</h4>
              <p className="text-xs text-gray-500">Interactive environments for deep exploratory data analysis.</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
              <div className="text-4xl mb-4">⚙️</div>
              <h4 className="font-bold text-[#042C53] mb-2">Scikit-learn</h4>
              <p className="text-xs text-gray-500">Robust machine learning library for scalable, accurate modeling.</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
              <div className="text-4xl mb-4">📊</div>
              <h4 className="font-bold text-[#042C53] mb-2">Power BI & Tableau</h4>
              <p className="text-xs text-gray-500">Industry-leading dashboard platforms for real-time visual insights.</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Reusing the How We Work Section to explain workflow */}
      <HowWeWorkSection />
      
    </motion.div>
  )
}

export default Solutions
