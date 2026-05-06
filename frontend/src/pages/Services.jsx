import React from 'react'
import { motion } from 'framer-motion'
import healthImg from '../../photos/health.png';
import bfsiImg from '../../photos/bfsi.png';

const Services = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="pt-24 pb-24 bg-white dark:bg-[#042C53] transition-colors duration-300"
    >
      <div className="container mx-auto px-6 max-w-6xl mt-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-[#042C53] dark:text-white mb-4">Our Services</h1>
          <p className="text-[#185FA5] dark:text-blue-200 text-lg max-w-2xl mx-auto">Specialized AI and data solutions tailored for Healthcare and BFSI domains.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 mb-16">
          {/* Healthcare */}
          <div className="relative rounded-3xl overflow-hidden group shadow-sm hover:shadow-md transition-shadow h-full min-h-[400px]">
            {/* Background Image Container */}
            <div 
              className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${healthImg})` }}
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/70 to-black/40" />

            <div className="relative z-20 p-6 md:p-10 h-full flex flex-col">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-3xl">🏥</span> Healthcare
              </h2>
              <ul className="space-y-4">
                <li className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-lg">
                  <h4 className="font-bold text-white mb-1">Patient risk prediction</h4>
                  <p className="text-sm text-blue-50">Identify high-risk patients early, enabling timely intervention and reducing costly readmissions.</p>
                </li>
                <li className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-lg">
                  <h4 className="font-bold text-white mb-1">Hospital analytics</h4>
                  <p className="text-sm text-blue-50">Optimize operations, resource allocation, and workflow efficiency using data-driven insights.</p>
                </li>
              </ul>
            </div>
          </div>

          {/* BFSI */}
          <div className="relative rounded-3xl overflow-hidden group shadow-sm hover:shadow-md transition-shadow h-full min-h-[400px]">
            {/* Background Image Container */}
            <div 
              className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${bfsiImg})` }}
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/70 to-black/40" />

            <div className="relative z-20 p-6 md:p-10 h-full flex flex-col">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-3xl">🏦</span> BFSI
              </h2>
              <ul className="space-y-4">
                <li className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-lg">
                  <h4 className="font-bold text-white mb-1">Fraud detection</h4>
                  <p className="text-sm text-blue-50">Real-time anomaly detection flags suspicious transactions, significantly reducing financial losses.</p>
                </li>
                <li className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-lg">
                  <h4 className="font-bold text-white mb-1">Credit risk analysis</h4>
                  <p className="text-sm text-blue-50">Make secure and accurate lending decisions based on comprehensive predictive modeling.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Core Services */}
        <div className="bg-[#042C53] dark:bg-white/10 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-10">Core Services</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20">
                <div className="text-3xl mb-4">🧠</div>
                <h4 className="font-bold text-lg mb-2">AI Models</h4>
                <p className="text-blue-200 text-sm">Custom predictive models built to solve your specific industry challenges.</p>
              </div>
              <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20">
                <div className="text-3xl mb-4">🔍</div>
                <h4 className="font-bold text-lg mb-2">Explainable AI</h4>
                <p className="text-blue-200 text-sm">Transparent algorithms providing interpretable outputs for regulatory compliance.</p>
              </div>
              <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-md border border-white/20">
                <div className="text-3xl mb-4">📊</div>
                <h4 className="font-bold text-lg mb-2">Dashboards</h4>
                <p className="text-blue-200 text-sm">Interactive, real-time Power BI and Tableau dashboards for clear decision-making.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Services
