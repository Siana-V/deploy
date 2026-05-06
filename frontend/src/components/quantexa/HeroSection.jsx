import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { Link } from 'react-router-dom';
import SplitReveal from '../shared/SplitReveal';

export default function HeroSection() {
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

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      
      const linesCount = 6;
      const centerY = window.innerHeight * 0.65;
      
      const strokeGradient = ctx.createLinearGradient(0, 0, window.innerWidth, 0);
      strokeGradient.addColorStop(0, '#1E3A8A');
      strokeGradient.addColorStop(0.5, '#3B82F6');
      strokeGradient.addColorStop(1, '#172554');

      for (let i = 0; i < linesCount; i++) {
        const amplitude = 120 + i * 25; 
        const freq1 = 0.0025 + i * 0.0004;
        const freq2 = 0.0015 - i * 0.0002;
        
        ctx.beginPath();
        ctx.strokeStyle = strokeGradient;
        ctx.globalAlpha = 0.3 + (i * 0.1); 
        ctx.lineWidth = 1.8;
        
        for (let x = 0; x <= window.innerWidth; x += 5) {
          const y = centerY + 
                    Math.sin(x * freq1 + time * (0.8 + i * 0.2)) * amplitude + 
                    Math.cos(x * freq2 - time * 0.5) * (amplitude * 0.6);
          if (x === 0) {
             ctx.moveTo(x, y);
          } else {
             ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        const dotX = ((time * 60) + i * (window.innerWidth / linesCount)) % window.innerWidth;
        const dotY = centerY + 
                     Math.sin(dotX * freq1 + time * (0.8 + i * 0.2)) * amplitude + 
                     Math.cos(dotX * freq2 - time * 0.5) * (amplitude * 0.6);

        ctx.beginPath();
        ctx.arc(dotX, dotY, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#2563EB';
        ctx.shadowColor = 'rgba(37, 99, 235, 0.6)';
        ctx.shadowBlur = 15;
        ctx.globalAlpha = 1;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      
      time += 0.015;
      animationFrameId = requestAnimationFrame(draw);
    };
    
    draw();
    
    return () => {
      window.removeEventListener('resize', setupCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-transparent dark:bg-[#042C53] overflow-hidden flex flex-col justify-center items-center transition-colors duration-300 pb-24 md:pb-0">
      {/* <canvas 
        ref={canvasRef} 
        className="absolute inset-0 z-0 pointer-events-none opacity-50 dark:opacity-20"
      /> */}
      
      <div className="relative z-10 container mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-12 items-center pt-24 md:pt-10">
        
        {/* Left Side: Text Content */}
        <div className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left mt-10 md:mt-0">
          <motion.div 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ delay: 0.1, duration: 0.6 }}
             className="mb-4"
          >
            <span className="text-[#185FA5] dark:text-blue-300 text-sm md:text-base font-bold tracking-[0.25em] uppercase">Predict. Price. Prosper.</span>
          </motion.div>

          <h1 className="text-[#042C53] dark:text-white font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] max-w-4xl tracking-tight mb-6 mt-4 md:mt-0">
             Transforming Healthcare & BFSI with Explainable AI
          </h1>
          
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.8, duration: 0.6 }}
             className="text-[#185FA5] dark:text-blue-200 mt-2 mb-8 md:mb-10 max-w-2xl text-base sm:text-lg md:text-2xl leading-relaxed font-semibold px-2 md:px-0"
          >
            Explainable AI and data-driven solutions for Healthcare and BFSI — driving better outcomes, secure systems, and sustainable growth.
          </motion.p>
          
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 1.0, duration: 0.5 }}
             className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start items-center mb-10 md:mb-12"
          >
             <Link to="/services" className="w-full sm:w-auto">
               <button className="group relative px-8 py-4 bg-[#185FA5] text-white font-bold text-base rounded-full overflow-hidden transition-all duration-300 w-full sm:w-auto text-center hover:scale-105 hover:bg-[#0C447C] shadow-lg shadow-[#185FA5]/30">
                 <span className="relative z-10 flex items-center justify-center gap-2">Explore Services <span className="text-xl leading-none transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></span>
               </button>
             </Link>
             <Link to="/contact" className="w-full sm:w-auto">
               <button className="group relative px-8 py-4 border-2 border-[#185FA5] text-[#185FA5] dark:text-white dark:border-white font-bold text-base rounded-full overflow-hidden transition-all duration-300 bg-transparent w-full sm:w-auto text-center hover:bg-[#E6F1FB] dark:hover:bg-white/10">
                 <span className="relative z-10">Contact Us</span>
               </button>
             </Link>
          </motion.div>


        </div>

        {/* Right Side: Visual Elements */}
        <div className="lg:col-span-2 hidden lg:flex items-center justify-center relative h-full min-h-[400px]">
          <motion.div 
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 1.5, duration: 0.8, type: 'spring' }}
             className="relative w-full max-w-[320px]"
          >
            <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 transform rotate-3 hover:rotate-0 transition-transform duration-500 z-20">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">FRAUD DETECTION MODEL</p>
              <h3 className="text-3xl font-extrabold text-[#042C53] mb-1">98.4%</h3>
              <p className="text-xs text-green-600 font-medium mb-6 flex items-center">▲ 12.5% vs baseline</p>
              
              <div className="flex items-end gap-2 h-16 mb-4">
                 {[40, 55, 45, 80, 65, 95].map((h, i) => (
                   <div key={i} className="w-8 bg-[#185FA5] rounded-t-sm" style={{ height: `${h}%`, opacity: 0.5 + (i * 0.1) }}></div>
                 ))}
              </div>
              <div className="flex justify-between text-[10px] text-gray-400 font-semibold">
                 <span>BFSI</span>
                 <span className="text-[#185FA5] bg-[#E6F1FB] px-2 py-0.5 rounded-full">Explainable AI</span>
              </div>
            </div>
            
            <div className="absolute -bottom-10 -left-12 bg-[#185FA5] rounded-xl shadow-xl p-5 border border-blue-400 text-white transform -rotate-2 hover:rotate-0 transition-transform duration-500 w-64 z-30">
              <p className="text-[10px] font-medium text-blue-200 uppercase tracking-wider mb-1">READMISSIONS REDUCED</p>
              <h3 className="text-3xl font-bold mb-1">-31%</h3>
              <p className="text-xs text-white/80 flex items-center">▲ Healthcare outcome</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trust Signals Underneath */}
      <div className="md:absolute md:bottom-0 md:left-0 w-full bg-white/80 dark:bg-[#042C53]/90 backdrop-blur-md border-t border-gray-100 dark:border-white/10 py-6 z-40 mt-12 md:mt-0">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 divide-x-0 md:divide-x divide-gray-100 dark:divide-white/10">
           <div className="text-center md:text-left md:pl-4">
             <div className="text-3xl md:text-2xl font-bold text-[#042C53] dark:text-white">2</div>
             <div className="text-[10px] md:text-xs text-gray-500 dark:text-blue-200 mt-1 uppercase tracking-wider">Sectors served</div>
           </div>
           <div className="text-center md:text-left md:pl-8 border-l md:border-l-0 border-gray-100 dark:border-white/10 pl-4">
             <div className="text-3xl md:text-2xl font-bold text-[#042C53] dark:text-white">5+</div>
             <div className="text-[10px] md:text-xs text-gray-500 dark:text-blue-200 mt-1 uppercase tracking-wider">AI solution types</div>
           </div>
           <div className="text-center md:text-left md:pl-8">
             <div className="text-3xl md:text-2xl font-bold text-[#042C53] dark:text-white">4</div>
             <div className="text-[10px] md:text-xs text-gray-500 dark:text-blue-200 mt-1 uppercase tracking-wider">SDGs aligned</div>
           </div>
           <div className="text-center md:text-left md:pl-8 border-l md:border-l-0 border-gray-100 dark:border-white/10 pl-4">
             <div className="text-3xl md:text-2xl font-bold text-[#042C53] dark:text-white">2026</div>
             <div className="text-[10px] md:text-xs text-gray-500 dark:text-blue-200 mt-1 uppercase tracking-wider">Est. Bangalore</div>
           </div>
        </div>
      </div>
    </div>
  );
}
