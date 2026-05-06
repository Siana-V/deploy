import React from 'react'
import { motion } from 'framer-motion'
import { Search, Database, BarChart, Globe, TrendingUp, Presentation } from 'lucide-react'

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
  const [isFlipped, setIsFlipped] = React.useState(false);

  return (
    <motion.div
      className="group h-[420px] rounded-[24px]"
      style={{ perspective: "1200px" }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div 
        className="w-full h-full relative"
        style={{ 
          transformStyle: "preserve-3d", 
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          transition: "transform 0.7s cubic-bezier(0.4, 0.2, 0.2, 1)",
          transformOrigin: "center center",
          boxShadow: isFlipped ? '0 16px 48px rgba(24,95,165,0.18)' : '0 4px 24px rgba(24,95,165,0.08)'
        }}
      >
        {/* Front Face */}
        <div 
          className="absolute inset-0 bg-[#DEE6E9] border border-[#CAD4D9] rounded-[24px] p-9"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="w-[52px] h-[52px] bg-[#F1F5F9] border border-[#E2E8F0] rounded-[14px] flex items-center justify-center text-[#185FA5] mb-5">
            {srv.icon}
          </div>

          <div className="flex gap-2 mb-4">
            {srv.tags.map((tag, tIdx) => (
              <div key={tIdx} className="bg-[#F1F5F9] border border-[#E2E8F0] text-[#185FA5] font-medium font-body text-[11px] px-3 py-1 rounded-[20px]">
                {tag}
              </div>
            ))}
          </div>

          <h3 className="font-heading font-semibold text-[20px] text-[#0A0F1C] mb-3">{srv.title}</h3>
          <p className="text-[14px] text-[#4A5568] font-body leading-[1.65] mb-6">
            {srv.body}
          </p>

          <div className="font-medium font-body text-[14px] text-[#185FA5] flex items-center gap-1 hover:text-[#0f4a81] transition-colors duration-300 mt-auto absolute bottom-9">
            Learn More <span className="transform transition-transform duration-300 group-hover:translate-x-1">→</span>
          </div>
        </div>

        {/* Back Face */}
        <div 
          className="absolute inset-0 rounded-[24px] overflow-hidden border border-[#CAD4D9]"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <img 
            src={srv.image} 
            alt={srv.title} 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </motion.div>
  );
};

const ServicesHome = () => {
  return (
    <section className="bg-[#F8FAFC] py-[100px]">
      <div className="container max-w-[540px] mx-auto text-center mb-[72px]">
        <div className="flex justify-center mb-2">
          <div className="eyebrow whitespace-nowrap">WHAT WE OFFER</div>
        </div>
        <h2 className="font-heading font-bold text-[40px] text-[#0A0F1C] leading-tight mb-4">
          Data Solutions for Every Stage
        </h2>
        <p className="font-body font-normal text-[18px] text-[#4A5568] leading-[1.6]">
          From building your first pipeline to scaling advanced analytics — we deliver at every level.
        </p>
      </div>

      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((srv, idx) => (
          <ServiceCard key={idx} srv={srv} idx={idx} />
        ))}
      </div>
    </section>
  )
}

export default ServicesHome
