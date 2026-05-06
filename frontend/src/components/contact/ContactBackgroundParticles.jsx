import React from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageSquare } from 'lucide-react'

const ContactBackgroundParticles = () => {
  // Generate random floating icons and particles
  const icons = [
    { Icon: Mail, size: 24, top: '15%', left: '10%', delay: 0, color: '#60A5FA' },
    { Icon: MessageSquare, size: 28, top: '25%', left: '85%', delay: 1, color: '#A78BFA' },
    { Icon: Mail, size: 20, top: '70%', left: '15%', delay: 2, color: '#2DD4BF' },
    { Icon: MessageSquare, size: 22, top: '65%', left: '75%', delay: 0.5, color: '#818CF8' },
    { Icon: Mail, size: 32, top: '40%', left: '90%', delay: 1.5, color: '#60A5FA' }
  ]

  const particles = [
    { size: '120px', color: 'rgba(96, 165, 250, 0.15)', top: '10%', left: '20%' },
    { size: '180px', color: 'rgba(167, 139, 250, 0.12)', top: '60%', left: '70%' },
    { size: '100px', color: 'rgba(45, 212, 191, 0.1)', top: '40%', left: '5%' }
  ]

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* GLOWING GRADIENT BLOBS */}
      {particles.map((p, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute rounded-full blur-[60px]"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            top: p.top,
            left: p.left,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 2
          }}
        />
      ))}

      {/* FLOATING ICONS */}
      {icons.map((item, i) => (
        <motion.div
          key={`icon-${i}`}
          className="absolute opacity-20"
          style={{
            top: item.top,
            left: item.left,
            color: item.color,
          }}
          animate={{
            y: [0, -25, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.15, 0.35, 0.15],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: item.delay
          }}
        >
          <item.Icon size={item.size} strokeWidth={1.5} />
        </motion.div>
      ))}

      {/* SUBTLE OVERLAY FOR READABILITY */}
      <div className="absolute inset-0 bg-white/20 backdrop-blur-[1px]" />
    </div>
  )
}

export default ContactBackgroundParticles
