import React from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    num: "01",
    title: "Discover",
    body: "We audit your data landscape, goals, and infrastructure to build a clear, prioritised roadmap."
  },
  {
    num: "02",
    title: "Analyse",
    body: "Our analysts clean, interrogate, and model your data using proven statistical techniques."
  },
  {
    num: "03",
    title: "Strategise",
    body: "A co-created data strategy aligned to your KPIs, with a concrete implementation timeline."
  },
  {
    num: "04",
    title: "Deliver",
    body: "Live dashboards, models, and full documentation — yours to own and operate from day one."
  }
]

const HowItWorks = () => {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  return (
    <section className="section-padding bg-surface-1 overflow-hidden" ref={containerRef}>
      <div className="container max-w-2xl text-center mb-20 flex flex-col items-center">
        <div className="eyebrow">HOW IT WORKS</div>
        <h2 className="text-section-h2 mb-4">Our Four-Step Process</h2>
        <p className="text-lead">
          A clear, structured approach that takes you from scattered data to confident decisions.
        </p>
      </div>

      <div className="container relative">
        {/* CONNECTING LINE */}
        <div className="absolute top-8 left-0 w-full z-0 px-[110px] hidden-mobile">
          <svg width="100%" height="2" preserveAspectRatio="none">
            <motion.line 
              x1="0" y1="1" x2="100%" y2="1" 
              stroke="#B5D4F4" strokeWidth="2" strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 4.5, ease: "linear" }}
            />
          </svg>
        </div>

        <div className="grid-4-cols relative z-10 gap-10">
          {steps.map((step, idx) => {
            const isLast = idx === 3
            return (
              <motion.div 
                key={idx}
                className="step-block flex flex-col items-center text-center max-w-[220px] mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: idx * 1.5 }}
              >
                <div className={`step-circle ${isLast ? 'step-amber' : 'step-blue'} mb-5 flex items-center justify-center`}>
                  <span className="font-mono text-[22px] font-semibold">{step.num}</span>
                </div>
                <h3 className="text-[18px] font-semibold font-heading text-primary mb-2 line-height-[1.2]">{step.title}</h3>
                <p className="text-[14px] text-secondary font-body">{step.body}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
