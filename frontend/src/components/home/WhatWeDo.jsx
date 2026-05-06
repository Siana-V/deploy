import React, { useRef, useState, useEffect } from 'react'
import { motion, useAnimationFrame, useMotionValue, animate } from 'framer-motion'
import { Database, BarChart2, Globe, TrendingUp, LayoutDashboard, ChevronLeft, ChevronRight } from 'lucide-react'

function mapRange(val, inMin, inMax, outMin, outMax) {
  return outMin + (outMax - outMin) * ((val - inMin) / (inMax - inMin));
}

const cards = [
  {
    icon: <Database size={22} color="#185FA5" />,
    title: "Starting From Zero?",
    body: "We build your entire data foundation — pipelines, surveys, and governance frameworks so your decisions are never guesswork.",
    pill: "Foundation",
    bg: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=700&q=80&fit=crop"
  },
  {
    icon: <BarChart2 size={22} color="#185FA5" />,
    title: "Already Have Data?",
    body: "We surface the patterns and opportunities buried inside your existing datasets — fast, clear, and actionable.",
    pill: "Analytics",
    bg: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80&fit=crop"
  },
  {
    icon: <Globe size={22} color="#185FA5" />,
    title: "Know Your Market",
    body: "Competitor benchmarking, segmentation, and market sizing — every move backed by real-world evidence.",
    pill: "Research",
    bg: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&q=80&fit=crop"
  },
  {
    icon: <TrendingUp size={22} color="#185FA5" />,
    title: "See What's Coming",
    body: "Demand forecasts, pricing models, and churn prediction built with ML and validated to accuracy your board can rely on.",
    pill: "Forecasting",
    bg: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=700&q=80&fit=crop"
  },
  {
    icon: <LayoutDashboard size={22} color="#185FA5" />,
    title: "Make Data Speak",
    body: "Executive dashboards and visual reports that communicate complex findings clearly to any audience at any level.",
    pill: "Visualisation",
    bg: "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=700&q=80&fit=crop"
  }
]

const WhatWeDo = () => {
  const cardsRef = useRef([])
  const baseAngle = useMotionValue(90) // START card 0 at 90 (FRONT)
  const isHovered = useRef(false)
  const isAnimating = useRef(false)
  const resumeTimeoutRef = useRef(null)
  
  const [activeDot, setActiveDot] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const match = window.matchMedia('(max-width: 768px)')
    setIsMobile(match.matches)
    const fn = e => setIsMobile(e.matches)
    match.addEventListener('change', fn)
    return () => match.removeEventListener('change', fn)
  }, [])

  // Auto-rotating Flat Ellipse Logic
  useAnimationFrame((time, delta) => {
    if (isMobile) return

    if (!isHovered.current && !isAnimating.current) {
      // 14 seconds per revolution = ~25.7 deg/sec
      baseAngle.set(baseAngle.get() - (360 / 14) * (delta / 1000))
    }

    const currentBase = baseAngle.get()
    
    // Find frontmost card for active dot targeting
    let frontIdx = 0
    let maxSin = -2

    // Apply exact math for all 5 rendering elements
    cardsRef.current.forEach((el, index) => {
      if (!el) return
      
      const angleDeg = currentBase + (index * 72)
      const rad = angleDeg * (Math.PI / 180)
      
      // Ellipse metrics per spec
      const radiusX = 520
      const radiusY = 90
      
      const x = radiusX * Math.cos(rad)
      const y = radiusY * Math.sin(rad)
      const sinVal = Math.sin(rad) // +1 is front, -1 is back
      
      if (sinVal > maxSin) {
        maxSin = sinVal
        frontIdx = index
      }

      // Linear maps based on sine position
      let scale = mapRange(sinVal, -1, 1, 0.55, 1.0)
      let opacity = sinVal < -0.6 ? 0 : mapRange(sinVal, -0.6, 1, 0.5, 1.0)
      let zIndex = Math.round(mapRange(sinVal, -1, 1, 1, 5))

      // Extra pulse math running continuously ONLY on the active front index
      if (sinVal > 0.95 && !isHovered.current) {
        const timePulse = Math.sin((time / 2000) * Math.PI * 2) 
        const pulseScale = mapRange(timePulse, -1, 1, 1.0, 1.02)
        scale *= pulseScale
      }

      // Render CSS Shadow depths
      let shadow = 'none'
      if (sinVal > 0.8) {
        shadow = '0 24px 64px rgba(24,95,165,0.18), 0 8px 20px rgba(0,0,0,0.09)'
      } else if (sinVal > 0) {
        shadow = '0 10px 32px rgba(24,95,165,0.10), 0 3px 8px rgba(0,0,0,0.06)'
      }

      el.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${scale})`
      el.style.opacity = opacity.toFixed(3)
      el.style.zIndex = zIndex
      el.style.boxShadow = shadow
    })

    if (activeDot !== frontIdx) setActiveDot(frontIdx)
  })

  // Wheel Controls (Targeting Exact 90deg front slot)
  const panToCard = (targetIdx) => {
    if (isAnimating.current || isMobile || activeDot === targetIdx) return
    isAnimating.current = true
    
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current)

    const currentBase = baseAngle.get()
    const targetBase = 90 - (targetIdx * 72)
    
    // Calculate shortest angular path jump (modulo trick to traverse cleanly without winding up CSS rotators)
    let diff = ((targetBase - currentBase) % 360 + 360) % 360
    if (diff > 180) diff -= 360

    animate(baseAngle, currentBase + diff, {
      duration: 0.6,
      ease: [0.76, 0, 0.24, 1],
      onComplete: () => {
        resumeTimeoutRef.current = setTimeout(() => {
          isAnimating.current = false
        }, 2000)
      }
    })
  }

  const panWheel = (dir) => {
    const shift = dir === 'next' ? 1 : -1
    let nextActive = activeDot + shift
    if (nextActive > 4) nextActive = 0
    if (nextActive < 0) nextActive = 4
    panToCard(nextActive)
  }

  // Visual card schema
  const renderCardContents = (card) => (
    <>
      <div className="absolute inset-0 bg-cover bg-center rounded-[24px]" style={{ backgroundImage: `url('${card.bg}')` }} />
      <div className="absolute inset-0 rounded-[24px]" style={{ background: 'rgba(255, 255, 255, 0.58)', backdropFilter: 'blur(3px) saturate(130%)', border: '1px solid rgba(255,255,255,0.75)' }} />
      
      <div className="relative z-10 p-[28px] h-full flex flex-col items-start text-left">
        <div className="flex items-center justify-center rounded-[12px]" style={{ width: 48, height: 48, background: 'rgba(24,95,165,0.10)', border: '1px solid rgba(24,95,165,0.22)' }}>
          {card.icon}
        </div>
        
        <div className="mt-[10px] px-[10px] py-[3px] rounded-[20px] font-body font-medium text-[11px]" style={{ background: 'rgba(24,95,165,0.08)', border: '1px solid rgba(24,95,165,0.18)', color: '#185FA5' }}>
          {card.pill}
        </div>
        
        <h3 className="font-heading font-semibold text-[19px] text-[#0A0F1C] mt-[16px] leading-[1.3]">{card.title}</h3>
        <p className="font-body font-normal text-[13px] text-[#4A5568] mt-[8px] leading-[1.6] line-clamp-4">{card.body}</p>
        
        <div className="absolute bottom-[28px] left-[28px] w-[36px] h-[3px] bg-[#185FA5] rounded-[2px]" />
      </div>
    </>
  )

  return (
    <section className="pt-[100px] pb-[120px] bg-[#F8FAFC]">
      <motion.div
        className="container max-w-[540px] mx-auto text-center mb-[72px]"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="flex justify-center mb-2">
          <div className="eyebrow whitespace-nowrap">WHAT WE DO</div>
        </div>
        <h2 className="font-heading font-bold text-[48px] text-[#0A0F1C] leading-tight mb-4">Data Solutions for Every Stage</h2>
        <p className="font-body font-normal text-[18px] text-[#4A5568] leading-[1.6]">
          From building your first pipeline to scaling advanced analytics — we deliver at every level.
        </p>
      </motion.div>

      {isMobile ? (
        // Mobile fallback overrides to classic snap-scroll blocks scaling off CSS width rules natively
        <div className="w-full pl-[5vw] pr-[5vw] flex overflow-x-auto snap-x snap-mandatory hide-scrollbar">
          <div className="flex gap-4 min-w-max pb-8">
            {cards.map((card, idx) => (
              <div 
                key={idx} 
                className="relative flex-none w-[85vw] max-w-[320px] h-[400px] rounded-[24px] snap-center shadow-lg border border-[#E2E8F0]"
              >
                {renderCardContents(card)}
              </div>
            ))}
          </div>
        </div>
      ) : (
        // 2D Math-driven Layout Platform
        <div 
          className="relative w-full h-[560px] overflow-hidden"
          onMouseEnter={() => isHovered.current = true}
          onMouseLeave={() => isHovered.current = false}
          aria-roledescription="carousel"
        >
          {/* Edge Controls */}
          <button onClick={() => panWheel('prev')} className="absolute left-[40px] top-1/2 -translate-y-1/2 z-20 w-[44px] h-[44px] bg-white border border-[#E2E8F0] rounded-full flex items-center justify-center hover:bg-[#EFF6FF] hover:border-[#185FA5] transition-all duration-300 group" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <ChevronLeft size={20} className="text-[#185FA5]" />
          </button>
          
          <button onClick={() => panWheel('next')} className="absolute right-[40px] top-1/2 -translate-y-1/2 z-20 w-[44px] h-[44px] bg-white border border-[#E2E8F0] rounded-full flex items-center justify-center hover:bg-[#EFF6FF] hover:border-[#185FA5] transition-all duration-300 group" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <ChevronRight size={20} className="text-[#185FA5]" />
          </button>

          {/* Ellipse Center Plot */}
          <div className="absolute top-[60%] left-1/2 w-0 h-0">
            {cards.map((card, idx) => (
              <div 
                key={idx}
                ref={el => cardsRef.current[idx] = el}
                onClick={() => panToCard(idx)}
                className="absolute left-0 top-0 w-[320px] h-[400px] rounded-[24px] will-change-transform will-change-opacity cursor-pointer transform-origin-center transition-none"
                aria-label={`Carousel tracking target: ${card.title}`}
              >
                {renderCardContents(card)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pagination Alignment Center */}
      <div className="flex justify-center items-center gap-2 mt-[48px]">
        {cards.map((_, idx) => (
          <button 
            key={idx} 
            onClick={() => !isMobile ? panToCard(idx) : null}
            className={`transition-all duration-250 h-[8px] ${
              activeDot === idx ? 'w-[24px] bg-[#185FA5] rounded-[4px]' : 'w-[8px] bg-[#D1D5DB] rounded-full'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default WhatWeDo
