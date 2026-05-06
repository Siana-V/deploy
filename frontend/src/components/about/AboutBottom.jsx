import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Target, Sun, ChevronDown } from 'lucide-react'
import AnimatedDataBackground from './AnimatedDataBackground'
import { SpotlightValues } from './SpotlightValues'

export const MissionVision = () => {
  return (
    <section className="pt-14 pb-20 bg-[#FFFFFF] relative z-0">
      <AnimatedDataBackground />
      
      <div className="container max-w-2xl text-center mb-14 flex flex-col items-center relative z-10">
        <div className="eyebrow text-[15px]">WHAT DRIVES US</div>
        <h2 className="text-section-h2">Mission &amp; Vision</h2>
      </div>

      <div className="container max-w-[760px] grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        
        {/* MISSION */}
        <motion.div 
          className="bg-surface-1 border border-[var(--border-default)] rounded-[20px] p-6 shadow-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-12 h-12 bg-surface-2 border border-[#B5D4F4] rounded-[14px] flex items-center justify-center text-[var(--brand-blue)] mb-6">
            <Target size={22} />
          </div>
          <h3 className="text-[20px] font-heading font-semibold text-primary mb-4">Our Mission</h3>
          <p className="text-body text-secondary text-[15px]">
            To democratise data intelligence — making analytics accessible, affordable, and actionable for businesses of every size, sector, and stage of growth. No organisation should make important decisions in the dark.
          </p>
        </motion.div>

        {/* VISION */}
        <motion.div 
          className="bg-surface-1 border border-[var(--border-default)] rounded-[20px] p-6 shadow-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="w-12 h-12 bg-surface-2 border border-[#B5D4F4] rounded-[14px] flex items-center justify-center text-[var(--brand-blue)] mb-6">
            <Sun size={22} />
          </div>
          <h3 className="text-[20px] font-heading font-semibold text-primary mb-4">Our Vision</h3>
          <p className="text-body text-secondary text-[15px]">
            A world where no business decision is made on guesswork. Where every founder, manager, and executive has the data clarity to move fast, move right, and build something that lasts.
          </p>
        </motion.div>

      </div>
    </section>
  )
}

export const CompanyValues = () => {
  return <SpotlightValues />
}
