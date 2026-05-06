import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function WaveGraphSection() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;
    let time = 0;

    const setupCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    
    window.addEventListener('resize', setupCanvas);
    setupCanvas();

    const waves = [
      { color: '#3A1B8A', opacity: 0.2, amplitude: 100, frequency: 0.002, speed: 0.18, blur: 5 },
      { color: '#7B4FFF', opacity: 0.5, amplitude: 140, frequency: 0.0025, speed: 0.28, blur: 15 },
      { color: '#1D4ED8', opacity: 0.8, amplitude: 80, frequency: 0.003, speed: 0.40, blur: 25 },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const centerY = window.innerHeight * 0.6; // position wave slightly below center
      
      waves.forEach((wave, index) => {
        ctx.beginPath();
        ctx.moveTo(0, centerY);

        for (let x = 0; x <= window.innerWidth; x += 5) {
          // Organic breathing shift in amplitude
          const timeShiftedAmplitude = wave.amplitude + Math.sin(time * 0.5 + index) * 20;

          const y = centerY + Math.sin(x * wave.frequency + time * wave.speed) * timeShiftedAmplitude;
          ctx.lineTo(x, y);
        }

        ctx.strokeStyle = wave.color;
        ctx.globalAlpha = wave.opacity;
        ctx.lineWidth = 3;
        
        ctx.shadowColor = wave.color;
        ctx.shadowBlur = wave.blur;

        ctx.stroke();
      });

      // Reset shadows
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      time += 0.008;
      animationFrameId = requestAnimationFrame(draw);
    };
    
    draw();
    
    return () => {
      window.removeEventListener('resize', setupCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen overflow-hidden flex flex-col justify-center py-20 pb-40">
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0"
      />
      
      <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-20 max-w-4xl mx-auto">
            <h2 className="bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#172554] bg-clip-text text-transparent text-base font-bold uppercase tracking-[0.4em] mb-5">
              WHY CHOOSE US?
            </h2>
            <h3 className="text-black font-heading text-4xl md:text-5xl lg:text-[4rem] font-black mb-6 leading-[1.1]">
              Why Businesses Choose Prodlytics?
            </h3>
            <p className="text-gray-700 text-base md:text-lg font-medium max-w-2xl mx-auto px-4">
              We are not just analysts — we are your dedicated data partners, invested in your growth.
            </p>
          </div>

         {/* Value Proposition Cards */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 max-w-7xl mx-auto">
            {[
              { 
                title: "Clarity at Every Level", 
                desc: "We translate complex datasets into clean executive dashboards and reports that drive confident, fast decision-making.",
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
                  </svg>
                )
              },
              { 
                title: "Evidence, Not Assumption", 
                desc: "Every recommendation is statistically validated. We show our working — always. No black boxes, no guesswork, no inflated promises.",
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>
                  </svg>
                )
              },
              { 
                title: "Built for Growth", 
                desc: "Whether you are building your first pipeline or scaling enterprise analytics, our solutions are designed to grow with your ambition.",
                icon: (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
                  </svg>
                )
              }
            ].map((card, idx) => (
                 <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: idx * 0.2, duration: 0.6 }}
                    className="bg-white/60 border border-white/80 rounded-2xl p-10 backdrop-blur-md shadow-lg flex flex-col items-start h-full"
                 >
                    <div className="w-14 h-14 bg-[#1D4ED8]/10 rounded-xl mb-5 flex items-center justify-center text-[#1D4ED8]">
                      {card.icon}
                    </div>
                    <h3 className="text-gray-900 text-xl font-heading font-bold mb-3">{card.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed font-medium">{card.desc}</p>
                 </motion.div>
            ))}
         </div>
      </div>
    </div>
  );
}
