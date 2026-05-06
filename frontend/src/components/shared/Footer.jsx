import React from 'react'
import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        
        {/* COL 1: Brand & Social */}
        <div className="footer-brand flex flex-col items-center md:items-start text-center md:text-left">
          <Link to="/" className="footer-logo flex justify-center md:justify-start w-full">
            <img src="/logo-icon.png" alt="Prodlytics logo" className="w-8 h-8 object-contain" />
            <span className="logo-text">Prodlytics</span>
          </Link>
          <p className="footer-desc !text-white text-center md:text-left max-w-sm">
            We help organisations turn data into decisions — from first data point to <br />full-scale intelligence.
          </p>
          <div className="social-row flex justify-center md:justify-start w-full">
            <a href="https://www.linkedin.com/company/prodlytics-predict-price-prosper/" target="_blank" rel="noreferrer" className="social-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="mailto:prodlytics@gmail.com" className="social-icon"><Mail size={18} /></a>
          </div>
        </div>

        {/* COL 2: Company */}
        <div className="footer-links-col flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="footer-title !text-white text-[16px]">COMPANY</h4>
          <div className="footer-links flex flex-col items-center md:items-start">
            <Link to="/about" className="footer-link">About Us</Link>
            <Link to="/services" className="footer-link">Services</Link>
            <Link to="/contact" className="footer-link">Contact</Link>
          </div>
        </div>

        {/* COL 4: Contact */}
        <div className="footer-contact-col flex flex-col items-center md:items-start text-center md:text-left">
          <h4 className="footer-title !text-white text-[16px]">CONTACT US</h4>
          <div className="footer-contact-details flex flex-col items-center md:items-start text-center md:text-left">
            <a href="mailto:prodlytics@gmail.com">prodlytics@gmail.com</a>
            <a href="tel:+919113278132">+91 9113278132</a>
            <a href="https://www.google.com/maps/search/?api=1&query=Christ+University+Incubation+Centre+Bangalore" target="_blank" rel="noreferrer" className="hover:text-[#FFFFFF] transition-colors">
              <address className="not-italic text-center md:text-left">
                Christ Incubation Center,<br/>
                R&D Block, 7th Floor,<br/>
                Christ University Central Campus
              </address>
            </a>
          </div>
        </div>

      </div>

      <div className="container">
        <div className="footer-bottom font-bold text-[15px] !text-white">
          <p>© 2026 Prodlytics. All rights reserved.</p>
          <div className="footer-legal">
            <Link to="/">Privacy Policy</Link>
            <span>·</span>
            <Link to="/">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
