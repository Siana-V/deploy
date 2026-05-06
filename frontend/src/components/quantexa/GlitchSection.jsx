import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const chars = '!<>-_\\\\/[]{}—=+*^?#________';

function ScrambleText({ text }) {
  const [displayText] = useState(text.replace(/./g, ' '));
  const textRef = useRef(null);

  useEffect(() => {
    let frameRequest;
    let frame = 0;
    const queue = [];
    
    // Setup queue
    for (let i = 0; i < text.length; i++) {
       const start = Math.floor(Math.random() * 40);
       const end = start + Math.floor(Math.random() * 40) + 20;
       queue.push({ from: text[i], start, end, char: '' });
    }

    let isAnimating = false;

    const update = () => {
      let output = '';
      let complete = 0;
      for (let i = 0, n = queue.length; i < n; i++) {
        let { from, start, end, char } = queue[i];
        if (frame >= end) {
          complete++;
          output += from;
        } else if (frame >= start) {
          if (!char || Math.random() < 0.28) {
             char = chars[Math.floor(Math.random() * chars.length)];
             queue[i].char = char;
          }
          output += `<span class="text-white/50">${char}</span>`;
        } else {
          output += ' ';
        }
      }
      
      if (textRef.current) {
         textRef.current.innerHTML = output;
      }
      
      if (complete === queue.length) {
         cancelAnimationFrame(frameRequest);
         isAnimating = false;
      } else {
         frameRequest = requestAnimationFrame(update);
         frame++;
      }
    };

    const runAnimation = () => {
       if (isAnimating) return;
       isAnimating = true;
       frame = 0;
       update();
    };

    if (!textRef.current) return;

    const st = ScrollTrigger.create({
      trigger: textRef.current,
      start: 'top 85%',
      onEnter: runAnimation
    });

    return () => {
       cancelAnimationFrame(frameRequest);
       st.kill();
    };
  }, [text]);

  return <span ref={textRef}>{displayText}</span>;
}

export default function GlitchSection() {
  const sectionRef = useRef(null);
  
  return (
    <div ref={sectionRef} className="relative w-full min-h-screen bg-black flex items-center py-24">
      {/* Scroll Transition Teal Panel */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
         <div className="panel-transition absolute top-0 left-0 w-32 h-32 bg-accent-cyan opacity-20 blur-[120px] rounded-full translate-x-[-50%] translate-y-[50%]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row gap-16 items-center">
         
         {/* Dots nav mockup */}
         <div className="hidden md:flex flex-col gap-4 mr-8">
            <div className="w-3 h-3 rounded-full border border-white"></div>
            <div className="w-3 h-3 rounded-full bg-white"></div>
            <div className="w-3 h-3 rounded-full border border-white"></div>
         </div>

         <div className="flex-1">
            <div className="text-gray-500 uppercase tracking-[0.2em] text-xs font-semibold mb-6 flex items-center gap-4">
              <span>Platform Capabilities</span>
            </div>
            
            <h2 className="text-white text-4xl md:text-5xl font-bold font-heading mb-10 tracking-tight">
               <ScrambleText text="Transform Reality" />
               <br />
               <ScrambleText text="Into Intelligence." />
            </h2>

            <div className="flex flex-col gap-6">
              {['Connect siloed data beautifully', 'AI-powered entity resolution', 'Real-time decision making'].map((point, index) => (
                 <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: 0.8 + (index * 0.15), duration: 0.6, ease: "easeOut" }}
                    className="flex items-center gap-4 text-white/80 text-base md:text-lg"
                 >
                    <span className="text-accent-cyan font-mono">›</span>
                    {point}
                 </motion.div>
              ))}
            </div>
         </div>
      </div>
    </div>
  );
}
