import React from 'react';
import { motion } from 'framer-motion';

export default function UnfairAdvantageSection() {
  const advantages = [
    { num: '01', title: 'Niche Focus', desc: 'Deep expertise in Healthcare and BFSI — not spread thin across industries.' },
    { num: '02', title: 'Explainability-first', desc: 'Every model ships with interpretable outputs. No black-box decisions.' },
    { num: '03', title: 'SDG-aligned', desc: 'Solutions map to SDG 3, 8, 9, and 12 for ESG-conscious organizations.' },
    { num: '04', title: 'Agile & Lean', desc: 'Startup speed and cost-efficiency vs. enterprise consulting overheads.' },
    { num: '05', title: 'Incubated', desc: 'Backed by Christ University Incubation Centre — strong institutional foundation.' },
    { num: '06', title: 'Full-stack Delivery', desc: 'Raw data to Power BI dashboards — end-to-end without stitching vendors.' }
  ];

  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-12">
          <h4 className="text-[#185FA5] text-xs font-bold uppercase tracking-widest mb-3">WHY PRODLYTICS</h4>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#042C53] mb-4">The unfair advantage</h2>
          <p className="text-[#185FA5] text-lg max-w-2xl">Not a generic AI firm — a focused niche partner aligned to your outcomes.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((adv, idx) => (
            <motion.div 
              key={adv.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-[#E2E8F0] hover:border-[#B5D4F4] transition-colors shadow-sm hover:shadow-md"
            >
              <div className="text-3xl font-heading font-bold text-[#185FA5] mb-4">{adv.num}</div>
              <h3 className="text-sm font-bold text-[#042C53] mb-3">{adv.title}</h3>
              <p className="text-xs text-[#185FA5] leading-relaxed">{adv.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
