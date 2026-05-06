import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const services = [
  { id: 1, title: 'Foundation', subheading: 'Starting From Zero?', description: 'We build your entire data foundation — pipelines, surveys, and governance frameworks.', image: '/foundation.jpg' },
  { id: 2, title: 'Analytics', subheading: 'Already Have Data?', description: 'We surface the patterns and opportunities buried inside your existing datasets — fast, clear, and actionable.', image: '/analytics.jpg' },
  { id: 3, title: 'Research', subheading: 'Know Your Market', description: 'Competitor benchmarking, segmentation, and market sizing — every move backed by real-world evidence.', image: '/research.jpg' },
  { id: 4, title: 'Forecasting', subheading: "See What's Coming", description: 'Demand forecasts and pricing models built with ML and validated to accuracy.', image: '/forecasting.jpg' },
  { id: 5, title: 'Visualisation', subheading: 'Make Data Speak', description: 'Executive dashboards and visual reports that communicate complex findings clearly.', image: '/visualization.jpg' }
];

const valueProps = [
  { 
    title: "Clarity at Every Level", 
    desc: "We translate complex datasets into clean executive dashboards and reports that drive confident, fast decision-making.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    )
  },
  { 
    title: "Evidence, Not Assumption", 
    desc: "Every recommendation is statistically validated. We show our working — always. No black boxes, no guesswork.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>
      </svg>
    )
  },
  { 
    title: "Built for Growth", 
    desc: "Whether you are building your first pipeline or scaling enterprise analytics, our solutions are designed to grow with your ambition.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
      </svg>
    )
  }
];

const cubicBezier = (t, p0, p1, p2, p3) => {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  let p = { x: 0, y: 0 };
  p.x = uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x;
  p.y = uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y;
  return p;
};

export default function IntegratedServices() {
  const containerRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 1440, height: 900 });
  const [globalT, setGlobalT] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const lastTimeRef = useRef();

  // Scroll tracking for the transition
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Animation values for the transition
  // 0.0 - 0.5: Circular Services
  // 0.5 - 1.0: Wave Graph Section
  const transitionProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  // Opacity of the circular sections
  const circularOpacity = useTransform(transitionProgress, [0, 0.25, 0.35], [1, 1, 0]);
  const waveOpacity = useTransform(transitionProgress, [0.3, 0.45], [0, 1]);
  
  // Traveling Card Animation
  const travelerX = useTransform(transitionProgress, [0.35, 0.65], ["50%", "25%"]);
  const travelerY = useTransform(transitionProgress, [0.35, 0.65], ["25%", "50%"]);
  const travelerScale = useTransform(transitionProgress, [0.35, 0.65], [1, 1.4]);
  const travelerOpacity = useTransform(transitionProgress, [0.3, 0.35, 0.8, 0.9], [0, 1, 1, 0]);
  const imageOpacity = useTransform(transitionProgress, [0.55, 0.7], [0, 1]);

  useEffect(() => {
    const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight });
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let requestRef;
    const animate = (time) => {
      if (lastTimeRef.current !== undefined && !isPaused) {
        const deltaTime = time - lastTimeRef.current;
        setGlobalT(prev => (prev + deltaTime * 0.00004) % 1);
      }
      lastTimeRef.current = time;
      requestRef = requestAnimationFrame(animate);
    };
    requestRef = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef);
  }, [isPaused]);

  // Determine the "center" card (the one with highest intensity)
  const centerIndex = services.findIndex((_, index) => {
    const cardT = (globalT + index * 0.2) % 1;
    return cardT > 0.4 && cardT < 0.6;
  });
  const activeService = services[centerIndex > -1 ? centerIndex : 0];

  return (
    <div ref={containerRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* SECTION 1: CIRCULAR SERVICES */}
        <motion.div style={{ opacity: circularOpacity }} className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="z-[999] text-center max-w-4xl px-6 flex flex-col items-center pointer-events-none relative -top-[100px]">
             <h2 className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#172554] bg-clip-text text-transparent text-base font-bold uppercase tracking-[0.4em] mb-5">WHAT WE DO</h2>
             <h3 className="text-black font-heading text-4xl lg:text-[4rem] font-black mb-6 leading-[1.1]">Data Solutions for Every Stage</h3>
             <p className="text-gray-600 text-lg font-medium leading-relaxed max-w-2xl">From building your first pipeline to scaling advanced analytics.</p>
          </div>

          <div className="absolute inset-0 overflow-visible">
            {services.map((service, index) => {
              const cardT = (globalT + index * 0.2) % 1;
              const w = dimensions.width; const h = dimensions.height;
              const p0 = { x: w * 1.1, y: h * 0.15 }; 
              const p1 = { x: w * 0.75, y: h * 0.85 };
              const p2 = { x: w * 0.25, y: h * 0.85 }; 
              const p3 = { x: w * -0.1, y: h * 0.15 };
              const pos = cubicBezier(cardT, p0, p1, p2, p3);
              const intensity = Math.sin(cardT * Math.PI); 
              
              return (
                <motion.div
                  key={service.id}
                  className="absolute"
                  style={{
                    left: 0, top: 0, x: pos.x, y: pos.y,
                    width: '320px', height: '240px',
                    zIndex: Math.round(intensity * 100),
                    opacity: 0.3 + intensity * 0.7,
                    scale: 0.4 + intensity * 0.6,
                    translateX: '-50%', translateY: '-50%'
                  }}
                >
                  <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/20">
                    <img src={service.image} className="absolute inset-0 w-full h-full object-cover" alt="" />
                    <div className="absolute inset-0 bg-black/50" />
                    <div className="relative z-10 p-5 flex flex-col justify-end h-full text-white">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-blue-400">{service.title}</h4>
                      <h5 className="text-base font-bold">{service.subheading}</h5>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* SECTION 2: WAVE GRAPH / WHY CHOOSE US */}
        <motion.div style={{ opacity: waveOpacity }} className="absolute inset-0 flex items-center justify-center">
            {/* Background Image on Content Arrival */}
            <motion.div 
               className="absolute inset-0 bg-[#F8FAFC]"
               style={{ opacity: useTransform(transitionProgress, [0.5, 0.6], [0, 1]) }}
            />

            <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                {/* LEFT SIDE: Target for the traveler */}
                <div className="relative min-h-[500px] flex items-center justify-center">
                    <motion.div 
                        className="w-full max-w-[600px] rounded-3xl overflow-hidden shadow-2xl h-[450px]"
                        style={{ opacity: imageOpacity }}
                    >
                        <img src="/why_choose_us.jpg" className="w-full h-full object-cover" alt="Why Choose Us" />
                    </motion.div>
                </div>

                {/* RIGHT SIDE: Vertical Stacked Cards */}
                <div className="space-y-6">
                    <div className="mb-12">
                         <h2 className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#172554] bg-clip-text text-transparent text-base font-bold uppercase tracking-[0.4em] mb-4">WHY CHOOSE US?</h2>
                         <h3 className="text-black font-heading text-4xl lg:text-[3.5rem] font-black leading-[1.1]">Why Businesses Choose Prodlytics?</h3>
                    </div>
                    {valueProps.map((card, idx) => (
                         <motion.div
                            key={idx}
                            style={{ 
                                x: useTransform(transitionProgress, [0.45, 0.6 + idx * 0.05], [50, 0]),
                                opacity: useTransform(transitionProgress, [0.45, 0.6 + idx * 0.05], [0, 1])
                            }}
                            className="bg-white border border-gray-100 rounded-2xl p-6 shadow-md flex items-start gap-5"
                         >
                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                                {card.icon}
                            </div>
                            <div>
                                <h4 className="text-lg font-heading font-bold text-gray-900 mb-1">{card.title}</h4>
                                <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
                            </div>
                         </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>

        {/* TRAVELING CARD (Duplicate) */}
        <motion.div
            className="fixed pointer-events-none z-[1000]"
            style={{
                left: travelerX,
                top: travelerY,
                opacity: travelerOpacity,
                scale: travelerScale,
                translateX: "-50%",
                translateY: "-50%",
                width: '320px',
                height: '240px'
            }}
        >
            <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/20 bg-black/80">
                <img src={activeService.image} className="absolute inset-0 w-full h-full object-cover" alt="" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="relative z-10 p-5 flex flex-col justify-end h-full text-white">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-blue-400">{activeService.title}</h4>
                    <h5 className="text-base font-bold">{activeService.subheading}</h5>
                    {/* Morph indicator */}
                    <motion.div 
                        className="absolute inset-0 bg-blue-600/30 backdrop-blur-sm"
                        style={{ opacity: useTransform(transitionProgress, [0.6, 0.75], [0, 1]) }}
                    />
                </div>
            </div>
        </motion.div>

      </div>
    </div>
  );
}
