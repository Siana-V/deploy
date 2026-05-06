import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/quantexa/HeroSection';
import ProblemSolutionSection from '../components/home/ProblemSolutionSection';
import HowWeWorkSection from '../components/home/HowWeWorkSection';
import USPHighlight from '../components/home/USPHighlight';
import SDGImpact from '../components/home/SDGImpact';
import CTASection from '../components/home/CTASection';

export default function Home() {
  const scrollRef = useRef(null);

  return (
    <motion.div
      ref={scrollRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full relative overflow-x-hidden bg-white dark:bg-[#042C53] transition-colors duration-300"
    >
      {/* Hero Section */}
      <div className="relative z-10">
        <HeroSection />
      </div>

      {/* About, Problem, Solutions */}
      <div className="relative z-10">
         <ProblemSolutionSection />
      </div>

      {/* How We Work */}
      <div className="relative z-10">
         <HowWeWorkSection />
      </div>

      {/* USP Highlight */}
      <div className="relative z-20">
         <USPHighlight />
      </div>
      
      {/* SDG Impact */}
      <div className="relative z-20">
         <SDGImpact />
      </div>

      {/* Final CTA */}
      <div className="relative z-20">
         <CTASection isHomePage={true} />
      </div>

    </motion.div>
  );
}
