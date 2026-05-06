import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'

const Hero = () => {
  const sectionRef = useRef(null)

  // Track scroll progress as the hero section leaves the viewport top
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // Smooth spring wrapper — removes jitter, keeps it premium
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    restDelta: 0.001,
  })

  // ── Hero container: subtle scale-down as it exits ──
  const heroScale   = useTransform(smoothProgress, [0, 0.6], [1, 0.94])
  const heroOpacity = useTransform(smoothProgress, [0, 0.55], [1, 0])

  // ── Text block: fade + drift upward ──
  const textY       = useTransform(smoothProgress, [0, 0.5], [0, -70])
  const textOpacity = useTransform(smoothProgress, [0, 0.38], [1, 0])

  // ── Scroll indicator: fade early ──
  const indicatorOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0])

  // ── Per-image parallax — each at a different speed for layered depth ──
  // Image order in grid: [1, 3, 2, 4] (top-left, top-right, bottom-left, bottom-right)
  const img1Y = useTransform(smoothProgress, [0, 1], [0, -45])  // top-left  — medium
  const img2Y = useTransform(smoothProgress, [0, 1], [0, -90])  // top-right — fastest
  const img3Y = useTransform(smoothProgress, [0, 1], [0, -25])  // bottom-left — slowest
  const img4Y = useTransform(smoothProgress, [0, 1], [0, -65])  // bottom-right — fast

  const imageParallax = [img1Y, img2Y, img3Y, img4Y]
  const imageNums     = [1, 3, 2, 4]

  return (
    <motion.section
      ref={sectionRef}
      className="hero"
      style={{ scale: heroScale, opacity: heroOpacity, transformOrigin: 'center top' }}
    >
      <div className="container hero-container">

        {/* ── LEFT COLUMN ── */}
        <motion.div
          className="hero-content"
          style={{ y: textY, opacity: textOpacity }}
        >
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            DATA CONSULTANCY &amp; BUSINESS INTELLIGENCE
          </motion.div>

          <h1 className="text-hero-h1">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              Build Smarter
            </motion.div>
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.56, duration: 0.7 }}
            >
              <span className="text-gradient">Business Decisions</span>
            </motion.div>
          </h1>

          <motion.p
            className="text-lead mt-6 mb-10 max-w-md"
            style={{ color: '#000000' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.76, duration: 0.8 }}
          >
            Prodlytics transforms raw, scattered data into clear, confident decisions.
            Whether you are starting from zero or scaling up — we bring the intelligence
            your business needs to grow.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.96, type: 'spring', bounce: 0.4 }}
          >
            <Link to="/contact" className="btn-primary group">
              Get Started
              <ArrowRight size={18} className="transform transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/services" className="btn-ghost">
              View Our Services
            </Link>
          </motion.div>
        </motion.div>

        {/* ── RIGHT COLUMN — floating visuals with per-image parallax ── */}
        <motion.div
          className="hero-visual h-full flex items-stretch"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.16, duration: 0.8 }}
        >
          <div className="grid grid-cols-2 grid-rows-2 gap-4 md:gap-6 max-w-[520px] w-full h-full mx-auto lg:ml-auto lg:mr-0">
            {imageNums.map((num, i) => (
              <motion.div
                key={num}
                className="relative rounded-[16px] overflow-hidden border-[3px] border-white shadow-[0_8px_20px_rgba(0,0,0,0.08)] bg-white group"
                style={{ y: imageParallax[i] }}
                whileHover={{ y: -6, transition: { duration: 0.3, ease: 'easeOut' } }}
              >
                <img
                  src={`/hero-grid-${num}.png`}
                  alt={`Business intelligence visualization ${num}`}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 border border-[var(--border-default)] rounded-[14px] pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* ── Scroll indicator — fades away on first scroll ── */}
      <motion.div
        className="scroll-indicator"
        style={{ opacity: indicatorOpacity }}
      >
        <span className="text-[12px] text-tertiary">Scroll to explore</span>
        <ChevronDown size={16} className="bounce-down" />
      </motion.div>
    </motion.section>
  )
}

export default Hero
