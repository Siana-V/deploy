import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    id: 1,
    title: 'Foundation',
    subheading: 'Starting From Zero?',
    description: 'We build your entire data foundation — pipelines, surveys, and governance frameworks so your decisions are never guesswork.',
    image: '/foundation.jpg'
  },
  {
    id: 2,
    title: 'Analytics',
    subheading: 'Already Have Data?',
    description: 'We surface the patterns and opportunities buried inside your existing datasets — fast, clear, and actionable.',
    image: '/analytics.jpg'
  },
  {
    id: 3,
    title: 'Research',
    subheading: 'Know Your Market',
    description: 'Competitor benchmarking, segmentation, and market sizing — every move backed by real-world evidence.',
    image: '/research.jpg'
  },
  {
    id: 4,
    title: 'Forecasting',
    subheading: "See What's Coming",
    description: 'Demand forecasts, pricing models, and churn prediction built with ML and validated to accuracy your board can rely on.',
    image: '/forecasting.jpg'
  },
  {
    id: 5,
    title: 'Visualisation',
    subheading: 'Make Data Speak',
    description: 'Executive dashboards and visual reports that communicate complex findings clearly to any audience at any level.',
    image: '/visualization.jpg'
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

export default function CircularServices() {
  const [globalT, setGlobalT] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });
  const requestRef = useRef();
  const lastTimeRef = useRef();

  useEffect(() => {
    const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight });
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const animate = (time) => {
    if (lastTimeRef.current !== undefined && !isPaused) {
      const deltaTime = time - lastTimeRef.current;
      setGlobalT(prev => (prev + deltaTime * 0.00004) % 1); // Slightly slower for a more fluid feel
    }
    lastTimeRef.current = time;
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isPaused]);

  return (
    <section className="relative w-full py-20 min-h-screen flex items-center justify-center overflow-visible z-20">
      <div className="z-[999] text-center max-w-3xl px-6 flex flex-col items-center pointer-events-none relative -top-[200px]">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <h2 className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#172554] bg-clip-text text-transparent text-base font-bold uppercase tracking-[0.4em] mb-5">WHAT WE DO</h2>
          <h3 className="text-black font-heading text-5xl lg:text-[4rem] font-black mb-6 leading-[1.1]">Data Solutions for Every Stage</h3>
          <p className="text-gray-600 text-lg font-medium leading-relaxed max-w-2xl">
            From building your first pipeline to scaling advanced analytics — we deliver at every level.
          </p>
        </motion.div>
      </div>

      <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-visible">
        <div className="relative w-full h-full flex items-center justify-center overflow-visible">
          {services.map((service, index) => {
            const cardT = (globalT + index * 0.2) % 1;
            
            const w = dimensions.width;
            const h = dimensions.height;
            const p0 = { x: w * 1.1, y: h * 0.15 };
            const p1 = { x: w * 0.75, y: h * 0.85 };
            const p2 = { x: w * 0.25, y: h * 0.85 };
            const p3 = { x: w * -0.1, y: h * 0.15 };
            
            const pos = cubicBezier(cardT, p0, p1, p2, p3);
            
            // Map t to intensity where 0 and 1 are 0 (edges) and 0.5 is 1 (center)
            const intensity = Math.sin(cardT * Math.PI); 
            
            const scale = 0.35 + intensity * 0.65; // 0.35 at edges, 1.0 at center
            const opacity = 0.5 + intensity * 0.5; // 0.5 at edges, 1.0 at center
            const zIndex = Math.round(intensity * 100);

            return (
              <motion.div
                key={service.id}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="absolute pointer-events-auto"
                style={{
                  left: 0,
                  top: 0,
                  x: pos.x,
                  y: pos.y,
                  width: '360px',
                  height: '260px',
                  zIndex: zIndex,
                  opacity: opacity,
                  scale: scale,
                  translateX: '-50%',
                  translateY: '-50%'
                }}
                transition={{ type: 'spring', stiffness: 60, damping: 20 }}
              >
                <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.4)] border border-white/20 group">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/55" />
                  
                  <div className="relative z-10 p-5 flex flex-col justify-end h-full text-white text-left">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-1 text-blue-400">{service.title}</h3>
                    <h4 className="text-base font-heading font-bold mb-2">{service.subheading}</h4>
                    <p className="text-gray-200 text-xs leading-relaxed font-medium">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="lg:hidden w-full mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 px-6 relative z-30">
        {services.map((service) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative w-full min-h-[350px] rounded-3xl overflow-hidden shadow-lg border border-gray-100"
          >
            <img 
              src={service.image} 
              alt={service.title} 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10 p-8 flex flex-col h-full justify-end text-white">
              <h3 className="text-base font-bold uppercase tracking-widest mb-2 text-blue-300">{service.title}</h3>
              <h4 className="text-3xl font-bold mb-4">{service.subheading}</h4>
              <p className="text-xl text-white/90 leading-relaxed font-medium">{service.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
