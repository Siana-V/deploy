import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    title: 'Head of Data, GlobalBank',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d'
  },
  {
    name: 'Michael Chang',
    title: 'Chief Compliance Officer',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d'
  },
  {
    name: 'Elena Rodriguez',
    title: 'Lead Investigator, TechCorp',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026703d'
  }
];

export default function TestimonialsSection() {
  return (
    <div className="w-full py-32 bg-[#05030f] relative overflow-hidden flex flex-col items-center">
      
      {/* Pill-shaped label */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-accent-violet rounded-full px-6 py-2 mb-20 shadow-[0_0_20px_rgba(123,79,255,0.4)]"
      >
        <span className="text-white text-sm font-semibold tracking-wide uppercase">Hear from our customers</span>
      </motion.div>

      <div className="container mx-auto px-6 max-w-4xl">
         <h2 className="text-center text-white text-3xl md:text-5xl font-heading font-medium leading-relaxed mb-24">
           "The speed at which we can unearth complex networks of risk has fundamentally changed how we operate."
         </h2>
         
         <div className="flex flex-row justify-center gap-12 md:gap-24">
           {testimonials.map((person, index) => (
             <div key={index} className="flex flex-col items-center">
                <motion.div
                   initial={{ y: -100, opacity: 0 }}
                   whileInView={{ y: 0, opacity: 1 }}
                   viewport={{ once: true, margin: "-50px" }}
                   transition={{ 
                     type: 'spring', 
                     stiffness: 150, 
                     damping: 12, 
                     delay: 0.2 + (index * 0.2)
                   }}
                   className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-white/20 shadow-xl mb-4"
                >
                   <img src={person.avatar} alt={person.name} className="w-full h-full object-cover" />
                </motion.div>
                
                <motion.div
                   initial={{ opacity: 0 }}
                   whileInView={{ opacity: 1 }}
                   viewport={{ once: true }}
                   transition={{ delay: 0.6 + (index * 0.2), duration: 0.5 }}
                   className="text-center"
                >
                   <h4 className="text-white font-medium text-sm md:text-base">{person.name}</h4>
                   <p className="text-muted text-xs md:text-sm mt-1">{person.title}</p>
                </motion.div>
             </div>
           ))}
         </div>
      </div>

    </div>
  );
}
