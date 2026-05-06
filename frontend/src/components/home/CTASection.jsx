import React from 'react';
import { Link } from 'react-router-dom';

export default function CTASection({ isHomePage = false }) {
  const bgStyle = isHomePage 
    ? "bg-[#0A3C6E]" 
    : "bg-[#042C53]";

  return (
    <section className={`${bgStyle} dark:bg-white/5 py-24 text-center border-t border-white/10 transition-colors duration-300`}>
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
          Ready to make your data work?
        </h2>
        <p className="text-blue-200 dark:text-blue-300 mb-10 max-w-lg mx-auto text-lg">
          Talk to the Prodlytics team about your Healthcare or BFSI challenge.
        </p>
        <Link to="/contact">
          <button className="bg-white text-[#042C53] font-bold py-4 px-10 rounded-full shadow-lg hover:scale-105 transition-transform flex items-center gap-2 mx-auto">
            Contact Prodlytics <span className="text-xl leading-none">↗</span>
          </button>
        </Link>
      </div>
    </section>
  );
}
