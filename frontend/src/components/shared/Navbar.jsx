import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const location = useLocation()
  useEffect(() => {
    document.documentElement.classList.remove('dark')
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (Math.abs(currentScrollY - lastScrollY) < 10) return
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  const links = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'SERVICES', path: '/services' },
    { name: 'TECHNOLOGY', path: '/technology' },
    { name: 'CONTACT', path: '/contact' }
  ]

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
    >
      <div className="nav-container">
        
        {/* LOGO */}
        <Link to="/" className="nav-logo" onClick={() => setMobileOpen(false)}>
          <img 
            src="/logo-icon.png" 
            alt="Prodlytics logo" 
            className="w-10 h-10 object-contain"
          />
          <span className="logo-text">Prodlytics</span>
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden lg:flex nav-links">
          {links.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.name}
              {location.pathname === link.path && <div className="nav-underline" />}
            </Link>
          ))}
        </div>
 
        {/* ACTIONS */}
        <div className="nav-actions flex items-center gap-3 md:gap-4 flex-shrink-0">
          <Link to="/contact" className="hidden sm:inline-flex btn-gold">Get Started</Link>
          <button className="lg:hidden p-2 text-[#042C53]" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <div className="mobile-overlay">
          <div className="mobile-links">
            {links.map((link, i) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="mobile-link"
                onClick={() => setMobileOpen(false)}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="btn-gold mt-6" onClick={() => setMobileOpen(false)}>
              Get Started
            </Link>
          </div>
        </div>
      )}
    </motion.nav>
  )
}

export default Navbar
