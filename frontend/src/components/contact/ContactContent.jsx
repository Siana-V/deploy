import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react'
import ContactBackgroundIcons from './ContactBackgroundIcons'

export const ContactHero = () => {
  return (
    <section className="relative pt-[120px] pb-10 text-center overflow-hidden">
      {/* Floating Icons & Dark Blue Background */}
      <ContactBackgroundIcons />
      
      <div className="container max-w-3xl flex flex-col items-center relative z-10">
        <motion.div 
          className="eyebrow !bg-transparent !text-white !border-none !p-0 !shadow-none"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Slide Into Our Inbox
        </motion.div>
        
        <h1 className="text-hero-h1 mb-6 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            Ready to make better Decisions?
          </motion.div>
        </h1>
        
        <motion.p 
          className="text-lead max-w-2xl mx-auto text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Have questions or want to collaborate?
          <br />
          Send us a message — we’ll reply within one business day.
        </motion.p>
      </div>
    </section>
  )
}

export const ContactContent = () => {
  const [status, setStatus] = useState('idle') // idle, loading, success

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => {
      setStatus('success')
    }, 1500)
  }

  return (
    <section className="bg-surface-1 py-[100px]">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* LEFT COLUMN: FORM */}
        <motion.div 
          className="bg-base border border-[var(--border-default)] rounded-[20px] p-10 shadow-card"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-[22px] font-heading font-semibold text-primary mb-2">Send Us a Message</h2>
          <p className="text-[14px] text-tertiary font-body mb-8">
            Fill in the form and our team will be in touch within 24 hours.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-body font-medium text-[13px] text-secondary">Full Name</label>
              <input required type="text" placeholder="Your full name" className="form-input" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-body font-medium text-[13px] text-secondary">Email Address</label>
              <input required type="email" placeholder="your@email.com" className="form-input" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-body font-medium text-[13px] text-secondary">Company (optional)</label>
              <input type="text" placeholder="Company or project name" className="form-input" />
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-body font-medium text-[13px] text-secondary">What can we help with?</label>
              <select className="form-select">
                <option value="">Select a service...</option>
                <option value="audit">Data Audit</option>
                <option value="analytics">Analytics</option>
                <option value="research">Market Research</option>
                <option value="forecasting">Forecasting</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-body font-medium text-[13px] text-secondary">Message</label>
              <textarea required placeholder="Tell us about your data challenges..." className="form-textarea" rows={5}></textarea>
            </div>

            {status === 'success' ? (
              <motion.div 
                className="w-full h-[52px] bg-[rgba(15,118,110,0.08)] border border-[var(--brand-teal)] rounded-[10px] flex items-center justify-center text-[var(--brand-teal)] font-semibold text-[15px]"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
              >
                <CheckCircle2 size={18} className="mr-2" />
                Sent! We'll reply within 24 hours.
              </motion.div>
            ) : (
              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="w-full h-[52px] bg-[var(--brand-blue)] text-white font-semibold font-body text-[15px] rounded-[10px] flex items-center justify-center hover:bg-[#0C447C] hover:shadow-[0_8px_24px_rgba(24,95,165,0.35)] transition-all duration-300 disabled:opacity-70"
              >
                {status === 'loading' ? 'Sending...' : 'Send Message →'}
              </button>
            )}
          </form>
        </motion.div>

        {/* RIGHT COLUMN: CONTACT INFO & MAP */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col"
        >
          <h2 className="text-[22px] font-heading font-semibold text-primary mb-3">Get in Touch</h2>
          <p className="text-[16px] text-secondary font-body mb-10">
            Whether you're ready to start a project or just exploring what's possible with your data — we'd love to hear from you.
          </p>

          <div className="flex flex-col gap-6 mb-9">
            <div className="flex items-start gap-4 bg-white/40 backdrop-blur-md border border-[#B5D4F4]/60 rounded-[12px] p-5 shadow-sm hover:bg-white/60 transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-white/50 border border-[#B5D4F4] flex items-center justify-center text-[var(--brand-blue)] shrink-0">
                <Mail size={18} />
              </div>
              <div className="flex flex-col">
                <span className="font-body font-medium text-[13px] text-secondary mb-1">Email us</span>
                <a href="mailto:prodlytics@gmail.com" className="font-body font-semibold text-[15px] text-primary hover:text-[var(--brand-blue)] hover:underline transition-colors">prodlytics@gmail.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white/40 backdrop-blur-md border border-[#B5D4F4]/60 rounded-[12px] p-5 shadow-sm hover:bg-white/60 transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-white/50 border border-[#B5D4F4] flex items-center justify-center text-[var(--brand-blue)] shrink-0">
                <Phone size={18} />
              </div>
              <div className="flex flex-col">
                <span className="font-body font-medium text-[13px] text-secondary mb-1">Call us</span>
                <span className="font-body font-semibold text-[15px] text-primary">+91 9113278132</span>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-white/40 backdrop-blur-md border border-[#B5D4F4]/60 rounded-[12px] p-5 shadow-sm hover:bg-white/60 transition-all duration-300">
              <div className="w-10 h-10 rounded-full bg-white/50 border border-[#B5D4F4] flex items-center justify-center text-[var(--brand-blue)] shrink-0">
                <MapPin size={18} />
              </div>
              <div className="flex flex-col">
                <span className="font-body font-medium text-[13px] text-secondary mb-1">Visit us</span>
                <span className="font-body text-[14px] text-secondary leading-[1.8]">
                  Christ Incubation Center,<br />
                  R&D Block, 7th Floor,<br />
                  Christ University Central Campus
                </span>
              </div>
            </div>
          </div>

          <div className="w-full h-[1px] bg-[var(--border-default)] mb-9" />

          {/* MAP */}
          <div className="w-full h-[220px] bg-surface-2 border border-[#B5D4F4] rounded-[16px] overflow-hidden relative flex items-center justify-center">
            <div className="absolute inset-0 bg-[#EFF6FF] opacity-40 z-10" />
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80&fit=crop" 
              alt="City map" 
              className="absolute inset-0 w-full h-full object-cover grayscale mix-blend-multiply opacity-50 z-0" 
            />
            <div className="relative z-20 flex flex-col items-center">
              <MapPin size={28} className="text-[var(--brand-blue)] mb-2" />
              <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded shadow-sm text-[13px] font-medium text-secondary">
                Prodlytics · Christ University, Bangalore
              </div>
            </div>
          </div>



        </motion.div>
      </div>
    </section>
  )
}
