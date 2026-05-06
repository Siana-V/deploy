import React from 'react'
import { motion } from 'framer-motion'

const SDGImpact = () => {
  const sdgs = [
    { id: 3, title: 'Health', desc: 'Improving clinical outcomes and patient safety.', color: 'bg-red-500' },
    { id: 8, title: 'Economic Growth', desc: 'Enhancing financial stability and inclusion.', color: 'bg-red-800' },
    { id: 9, title: 'Innovation', desc: 'Building resilient AI infrastructure.', color: 'bg-orange-500' },
    { id: 12, title: 'Efficiency', desc: 'Responsible data usage and operational waste reduction.', color: 'bg-yellow-600' }
  ]

  return (
    <section className="py-24 bg-white dark:bg-[#042C53] transition-colors duration-300">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#042C53] dark:text-white mb-4">SDG Impact</h2>
          <p className="text-gray-600 dark:text-blue-200">Our solutions are aligned with global sustainability goals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sdgs.map((sdg, idx) => (
            <motion.div
              key={sdg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#F8FAFC] dark:bg-white/5 p-8 rounded-3xl border border-[#E2E8F0] dark:border-white/10 flex flex-col items-center text-center"
            >
              <div className={`w-12 h-12 ${sdg.color} text-white rounded-lg flex items-center justify-center font-bold text-xl mb-4`}>
                {sdg.id}
              </div>
              <h3 className="text-lg font-bold text-[#042C53] dark:text-white mb-2">{sdg.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{sdg.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SDGImpact
