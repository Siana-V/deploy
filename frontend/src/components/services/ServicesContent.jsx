import React from 'react'
import { motion } from 'framer-motion'
import { Search, Database, BarChart, Globe, TrendingUp, Presentation } from 'lucide-react'

// --- SERVICES HERO & BANNER ---
export const ServicesHero = () => {
  return (
    <section className="pt-[100px] pb-5 text-center" style={{ background: 'linear-gradient(to bottom, #FFFFFF 0%, #FFFFFF 85%, #F0F7FF 100%)' }}>
      <div className="container max-w-3xl flex flex-col items-center">
        <motion.div 
          className="eyebrow text-[13px]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          WHAT WE OFFER
        </motion.div>
        
        <h1 className="text-hero-h1 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Comprehensive Data Services,
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="text-gradient">End to End</span>
          </motion.div>
        </h1>
        
        <motion.p 
          className="text-lead max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          From data collection and cleaning to predictive modelling and executive reporting — Prodlytics covers the full data value chain.
        </motion.p>
      </div>

      <div className="container max-w-6xl mt-6 mb-20 px-6">
        <motion.div 
          className="w-full h-[320px] rounded-[20px] overflow-hidden shadow-card relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute inset-0 bg-[var(--brand-blue)] opacity-[0.08] z-10 mixt-blend-multiply" />
          <img 
            src="/services_hero_dashboard.png" 
            alt="Laptop displaying data charts" 
            className="w-full h-full object-cover relative z-0"
          />
        </motion.div>
      </div>
    </section>
  )
}

// --- SERVICES GRID ---
const servicesData = [
  {
    icon: <Search size={24} />,
    tags: ["Consulting", "Strategy"],
    title: "Data Audit & Discovery",
    body: "We assess your current data landscape — sources, quality, gaps, and governance. You receive a detailed audit report with a prioritised roadmap for building data maturity.",
    image: "/data-audit.png"
  },
  {
    icon: <Database size={24} />,
    tags: ["Engineering", "Cloud"],
    title: "Data Infrastructure & Pipelines",
    body: "We design and build the data pipelines, warehouses, and ETL processes your business needs to collect, store, and access clean data reliably and at scale.",
    image: "/data-infra.png"
  },
  {
    icon: <BarChart size={24} />,
    tags: ["Analytics", "BI"],
    title: "Advanced Analytics & Reporting",
    body: "Statistical analysis, cohort studies, funnel analysis, and custom reporting dashboards tailored to your KPIs and delivered in the tools your team already uses.",
    image: "/advanced-analytics.png"
  },
  {
    icon: <Globe size={24} />,
    tags: ["Research", "Strategy"],
    title: "Market & Competitive Intelligence",
    body: "Primary and secondary research, competitor benchmarking, customer segmentation, and market sizing — so you enter markets with evidence, not assumption.",
    image: "/market-intel.png"
  },
  {
    icon: <TrendingUp size={24} />,
    tags: ["ML", "Forecasting"],
    title: "Predictive Modelling & Forecasting",
    body: "Machine learning models that forecast demand, churn, pricing, and risk. Built, validated, and documented for your team to own and operate independently.",
    image: "/predictive-modelling.png"
  },
  {
    icon: <Presentation size={24} />,
    tags: ["Design", "Reporting"],
    title: "Data Visualisation & Dashboards",
    body: "Executive dashboards, operational reports, and public-facing data stories — designed to communicate complex findings clearly to any audience.",
    image: "/data-visualisation.png"
  }
]

const ServiceCard = ({ srv, idx }) => {
  return (
    <motion.div
      className="group h-[420px] rounded-[20px] bg-[#F0F2F2] border border-[#DDE0E0] p-9 shadow-sm hover:shadow-card hover:border-[var(--brand-blue)] transition-all duration-300"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-[52px] h-[52px] bg-surface-2 border border-[#B5D4F4] rounded-[14px] flex items-center justify-center text-[var(--brand-blue)] mb-5">
        {srv.icon}
      </div>

      <div className="flex gap-2 mb-4">
        {srv.tags.map((tag, tIdx) => (
          <div key={tIdx} className="bg-surface-2 border border-[rgba(24,95,165,0.20)] text-[var(--brand-blue)] font-medium font-body text-[11px] px-3 py-1 rounded-[20px]">
            {tag}
          </div>
        ))}
      </div>

      <h3 className="text-card-h3 mb-3">{srv.title}</h3>
      <p className="text-[14px] text-secondary font-body line-height-[1.65] mb-6">
        {srv.body}
      </p>

    </motion.div>
  );
};

export const ServicesGrid = () => {
  return (
    <section className="pb-32 bg-[#F0F7FF]">
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((srv, idx) => (
          <ServiceCard key={idx} srv={srv} idx={idx} />
        ))}
      </div>
    </section>
  )
}
