import React from 'react';
import bgImage from '../../../photos/home.png';

const USPHighlight = () => {
  const sentence = "Transforming Healthcare and BFSI through explainable AI and data-driven intelligence…";
  
  return (
    <section className="relative py-24 bg-[#042C53] text-white overflow-hidden">
      {/* Background Image Container */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />
      {/* Dark Overlay Layer for Readability */}
      <div 
        className="absolute inset-0 z-10"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.45)' }}
      />
      {/* Secondary Navy Tint Layer */}
      <div 
        className="absolute inset-0 z-10 bg-[#042C53]/40"
      />

      <div className="container relative z-20 mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-heading font-bold leading-tight">
            {sentence}
          </h2>
        </div>
      </div>
    </section>
  );
};

export default USPHighlight;
