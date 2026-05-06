import React from 'react'
import { motion } from 'framer-motion'

const ContactBackgroundWaves = () => {
  // Wave configurations for cyan, blue, and violet
  const waves = [
    {
      id: 'cyan-wave',
      color: '#22D3EE',
      opacity: 0.4,
      duration: 15,
      y: [20, 25, 20],
      d: "M0 100 Q 250 50 500 100 T 1000 100 T 1500 100 V 200 H 0 Z"
    },
    {
      id: 'blue-stream',
      color: '#3B82F6',
      opacity: 0.3,
      duration: 18,
      y: [10, 15, 10],
      d: "M0 80 Q 300 130 600 80 T 1200 80 T 1800 80 V 200 H 0 Z"
    },
    {
      id: 'violet-glow',
      color: '#8B5CF6',
      opacity: 0.25,
      duration: 22,
      y: [30, 40, 30],
      d: "M0 120 Q 400 70 800 120 T 1600 120 T 2400 120 V 200 H 0 Z"
    }
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* SVG Container for Neon Waves */}
      <svg 
        className="absolute bottom-0 left-0 w-full h-full opacity-60" 
        preserveAspectRatio="none"
        viewBox="0 0 1440 200"
      >
        <defs>
          {/* Neon Glow Filters */}
          {waves.map((w) => (
            <filter key={`filter-${w.id}`} id={`glow-${w.id}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          ))}
        </defs>

        {waves.map((w, i) => (
          <motion.path
            key={w.id}
            initial={{ x: -500 }}
            animate={{ 
              x: [0, -1440],
              y: w.y 
            }}
            transition={{
              x: {
                duration: w.duration,
                repeat: Infinity,
                ease: "linear"
              },
              y: {
                duration: 6 + i,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            d={w.d}
            fill="none"
            stroke={w.color}
            strokeWidth="3"
            strokeOpacity={w.opacity}
            filter={`url(#glow-${w.id})`}
            style={{ mixBlendMode: 'screen' }}
          />
        ))}
      </svg>

      {/* SUBTLE OVERLAY MASK */}
      <div className="absolute inset-0 bg-[#2C2D2D]/60 backdrop-blur-[2px]" />
    </div>
  )
}

export default ContactBackgroundWaves
