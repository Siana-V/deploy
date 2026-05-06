import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ShieldCheck, Search, Lightbulb, Users, Rocket, TrendingUp } from 'lucide-react';

const valuesData = [
  { icon: ShieldCheck, title: "Integrity", body: "We present data honestly, without spin.\nOur recommendations serve your goals, not ours." },
  { icon: Search, title: "Rigour", body: "Every analysis is statistically validated.\nWe show our methods and assumptions — always." },
  { icon: Lightbulb, title: "Clarity", body: "Complex insights delivered simply.\nNo jargon, no confusion — just clear direction." },
  { icon: Users, title: "Collaboration", body: "We work with you, not for you.\nYour team's knowledge shapes our analysis." },
  { icon: Rocket, title: "Innovation", body: "We stay at the edge of data science,\nbringing proven new techniques to your challenges." },
  { icon: TrendingUp, title: "Impact", body: "We measure success by the decisions you make\nand the growth you achieve — not reports delivered." }
];

export const SpotlightValues = () => {
    const sectionRef = useRef(null);
    const cardsRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(null);
    const areCardsInView = useInView(cardsRef, { once: true, amount: 0.3 });

    return (
        <section ref={sectionRef} className="py-[100px] overflow-hidden relative bg-[#F8FAFC]">
            {/* Section header */}
            <div className="container max-w-[640px] text-center mb-16 relative z-20">
                <div className="eyebrow justify-center uppercase tracking-widest text-[#185FA5] font-bold text-[15px] mb-4">OUR VALUES</div>
                <h2 className="font-heading font-bold text-[40px] text-[#0A0F1C] leading-[1.2] mb-6">What We Stand For</h2>
                <p className="font-body font-normal text-[18px] text-[#4A5568] leading-[1.6]">
                    Six principles that shape every engagement and every decision we make.
                </p>
            </div>

            {/* Cards wrapper */}
            <div className="container max-w-[1400px] relative" ref={cardsRef}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
                    {valuesData.map((item, i) => {
                        const isSpotlit = activeIndex === i;

                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                                animate={areCardsInView ? { opacity: 1, y: isSpotlit ? -8 : 0, scale: 1 } : {}}
                                transition={{
                                    duration: 0.6,
                                    delay: i * 0.2,
                                    ease: [0.16, 1, 0.3, 1]
                                }}
                                onMouseEnter={() => setActiveIndex(i)}
                                onMouseLeave={() => setActiveIndex(null)}
                                className={`relative w-full min-h-[280px] rounded-2xl p-6 transition-all duration-300 cursor-default flex flex-col items-start bg-white border ${
                                    isSpotlit 
                                        ? 'border-[#185FA5]/30 shadow-xl z-10 scale-105' 
                                        : 'border-[#E2E8F0] shadow-sm z-0'
                                }`}
                            >
                                {/* Active Radial Glow */}
                                {isSpotlit && (
                                    <div className="absolute inset-0 bg-blue-50/50 rounded-2xl -z-10 pointer-events-none" />
                                )}

                                {/* Icon Housing */}
                                <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 mb-6 border ${isSpotlit ? 'bg-[#EFF6FF] border-[#B5D4F4] text-[#185FA5]' : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'}`}>
                                    <item.icon size={20} strokeWidth={2} />
                                </div>

                                {/* Content */}
                                <h3 className={`font-heading font-bold text-base mb-3 transition-colors duration-300 ${isSpotlit ? 'text-[#0A0F1C]' : 'text-[#1E3A8A]'}`}>
                                    {item.title}
                                </h3>
                                
                                <p className={`font-body text-[12px] leading-relaxed transition-colors duration-300 ${isSpotlit ? 'text-[#4A5568]' : 'text-[#64748B]'}`}>
                                    {item.body}
                                </p>

                                {/* Sequence Number decorator */}
                                <div className={`absolute bottom-6 right-6 font-mono text-[24px] font-black transition-all duration-300 select-none ${isSpotlit ? 'opacity-10 text-[#185FA5]' : 'opacity-0'}`}>
                                    0{i + 1}
                                </div>

                                {/* Active Pulse indicator */}
                                {isSpotlit && (
                                    <div className="absolute top-6 right-6">
                                        <div className="relative w-1.5 h-1.5">
                                            <div className="absolute inset-0 bg-[#185FA5] rounded-full" />
                                            <motion.div
                                                className="absolute inset-0 bg-[#185FA5] rounded-full"
                                                animate={{ scale: [1, 3], opacity: [0.6, 0] }}
                                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
