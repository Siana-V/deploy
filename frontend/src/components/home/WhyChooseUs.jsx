import React from 'react'
import { motion } from 'framer-motion'
import { Eye, ShieldCheck, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: <Eye size={24} />,
    title: "Clarity at Every Level",
    body: "We translate complex datasets into clean executive dashboards and reports that drive confident, fast decision-making."
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Evidence, Not Assumption",
    body: "Every recommendation is statistically validated. We show our working — always. No black boxes, no guesswork, no inflated promises."
  },
  {
    icon: <TrendingUp size={24} />,
    title: "Built for Growth",
    body: "Whether you are building your first pipeline or scaling enterprise analytics, our solutions are designed to grow with your ambition."
  }
]

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-base">
      <div className="container max-w-2xl text-center mb-20 flex flex-col items-center">
        <div className="eyebrow">WHY CHOOSE US</div>
        <h2 className="text-section-h2 mb-4">Why Businesses Choose Prodlytics</h2>
        <p className="text-lead">
          We are not just analysts — we are your dedicated data partners, invested in your growth.
        </p>
      </div>

        <div className="container max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((item, idx) => (
            <motion.div 
              key={idx} 
              className="feature-block flex flex-col p-12 border border-[#0A192F] rounded-xl bg-white h-full shadow-sm hover:shadow-md transition-shadow duration-300"
            initial={{ opacity: 0, y: 36, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
          >
            <div className="feature-icon mb-5">
              {item.icon}
            </div>
            <h3 className="text-[22px] font-heading font-semibold text-primary mb-3">{item.title}</h3>
            <p className="text-body text-secondary">{item.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default WhyChooseUs
