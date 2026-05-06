import React from 'react'
import { motion } from 'framer-motion'

const Technology = () => {
  const techStack = [
    { name: 'Python', icon: '🐍', desc: 'The core language for our AI and data models.' },
    { name: 'Jupyter Notebook', icon: '📓', desc: 'Used for interactive data exploration and analysis.' },
    { name: 'Scikit-learn', icon: '⚙️', desc: 'Powerful library for machine learning and predictive modeling.' },
    { name: 'Power BI / Tableau', icon: '📊', desc: 'Industry-standard tools for creating interactive dashboards.' }
  ]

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
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-[#042C53] dark:text-white mb-4">Technology</h1>
          <p className="text-[#185FA5] dark:text-blue-200 text-lg max-w-2xl mx-auto">
            We use industry-standard tools and a simplified workflow to deliver powerful AI solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {techStack.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#F8FAFC] dark:bg-white/5 p-8 rounded-3xl border border-[#E2E8F0] dark:border-white/10 text-center"
            >
              <div className="text-4xl mb-4">{tech.icon}</div>
              <h3 className="text-xl font-bold text-[#042C53] dark:text-white mb-2">{tech.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">{tech.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-[#042C53] dark:bg-white/10 rounded-3xl p-10 md:p-16 text-white">
          <h2 className="text-3xl font-bold mb-10 text-center">Our Simple Workflow</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4 relative">
            {[
              { step: 'Ingestion', desc: 'Gather data from sources' },
              { step: 'Processing', desc: 'Clean and analyze data' },
              { step: 'Modeling', desc: 'Predict trends and outcomes' },
              { step: 'Explainability', desc: 'Make insights understandable' },
              { step: 'Decisions', desc: 'Enable data-driven actions' }
            ].map((item, idx) => (
              <div key={item.step} className="text-center relative">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                  {idx + 1}
                </div>
                <h4 className="font-bold mb-2">{item.step}</h4>
                <p className="text-xs text-blue-200">{item.desc}</p>
                {idx < 4 && (
                  <div className="hidden md:block absolute top-6 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-white/20" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Technology
