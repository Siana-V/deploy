import React from 'react'
import { motion } from 'framer-motion'
import contactImg from '../../photos/contact.png';

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white dark:bg-[#042C53] transition-colors duration-300"
    >
      {/* HERO BANNER */}
      <div className="relative min-h-[45vh] md:min-h-[50vh] pt-24 pb-12 flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${contactImg})` }}
        />
        {/* White Layer Overlay for Text Visibility */}
        <div className="absolute inset-0 z-0 bg-white/85 dark:bg-[#042C53]/85" />
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <h1 className="text-3xl md:text-5xl font-heading font-extrabold text-[#042C53] dark:text-white mb-4 uppercase drop-shadow-md">Connect with us .</h1>
          <p className="text-[#185FA5] dark:text-blue-200 text-lg md:text-2xl font-bold max-w-3xl mx-auto leading-relaxed drop-shadow-sm">
            Ready to transform your data into actionable intelligence? We are here to help.<br/>
            <span className="text-sm md:text-lg opacity-90 font-bold mt-4 block text-[#042C53] dark:text-blue-100">We usually reply within one business day.</span>
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 max-w-5xl py-20">
        <div className="grid md:grid-cols-5 gap-10 bg-[#F8FAFC] dark:bg-white/5 rounded-3xl overflow-hidden border border-[#E2E8F0] dark:border-white/10 shadow-sm">
          
          {/* Contact Information */}
          <div className="md:col-span-2 bg-[#042C53] text-white p-6 md:p-12 flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
              <ul className="space-y-8">
                <li className="flex items-start gap-4">
                  <div className="text-2xl text-blue-300">✉️</div>
                  <div>
                    <h4 className="font-bold text-sm text-blue-200 uppercase tracking-wider mb-1">Email Us</h4>
                    <a href="mailto:prodlytics@gmail.com" className="text-white hover:text-blue-300 transition-colors break-all">prodlytics@gmail.com</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="text-2xl text-blue-300">📞</div>
                  <div>
                    <h4 className="font-bold text-sm text-blue-200 uppercase tracking-wider mb-1">Phone</h4>
                    <a href="tel:+919113278132" className="text-white hover:text-blue-300 transition-colors">+91 9113278132</a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="text-2xl text-blue-300">📍</div>
                  <div>
                    <h4 className="font-bold text-sm text-blue-200 uppercase tracking-wider mb-1">Location</h4>
                    <a href="https://www.google.com/maps/search/?api=1&query=Christ+University+Incubation+Centre+Bangalore" target="_blank" rel="noreferrer" className="text-white leading-relaxed hover:text-blue-300 transition-colors block">
                      Christ University Incubation Centre<br/>
                      Bangalore, India
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="text-2xl text-blue-300">💼</div>
                  <div>
                    <h4 className="font-bold text-sm text-blue-200 uppercase tracking-wider mb-1">Follow Us</h4>
                    <a href="https://www.linkedin.com/company/prodlytics-predict-price-prosper/" target="_blank" rel="noreferrer" className="text-white hover:text-blue-300 transition-colors">
                      LinkedIn
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            {/* Decorative Background Elements */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#185FA5] rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute top-10 -left-10 w-32 h-32 bg-blue-400 rounded-full opacity-20 blur-2xl"></div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-3 p-6 md:p-12 bg-white dark:bg-transparent">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-bold text-[#042C53] dark:text-white mb-2">First Name</label>
                  <input type="text" id="firstName" className="w-full bg-[#F8FAFC] dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#185FA5] focus:ring-1 focus:ring-[#185FA5] transition-all dark:text-white" placeholder="Jane" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-bold text-[#042C53] dark:text-white mb-2">Last Name</label>
                  <input type="text" id="lastName" className="w-full bg-[#F8FAFC] dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#185FA5] focus:ring-1 focus:ring-[#185FA5] transition-all dark:text-white" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-[#042C53] dark:text-white mb-2">Email Address</label>
                <input type="email" id="email" className="w-full bg-[#F8FAFC] dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#185FA5] focus:ring-1 focus:ring-[#185FA5] transition-all dark:text-white" placeholder="jane@company.com" />
              </div>

              <div>
                <label htmlFor="industry" className="block text-sm font-bold text-[#042C53] dark:text-white mb-2">Industry</label>
                <select id="industry" className="w-full bg-[#F8FAFC] dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#185FA5] focus:ring-1 focus:ring-[#185FA5] transition-all text-gray-700 dark:text-white">
                  <option value="" className="dark:bg-[#042C53]">Select an industry</option>
                  <option value="healthcare" className="dark:bg-[#042C53]">Healthcare</option>
                  <option value="bfsi" className="dark:bg-[#042C53]">BFSI</option>
                  <option value="other" className="dark:bg-[#042C53]">Other</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-[#042C53] dark:text-white mb-2">Message</label>
                <textarea id="message" rows="4" className="w-full bg-[#F8FAFC] dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-[#185FA5] focus:ring-1 focus:ring-[#185FA5] transition-all resize-none dark:text-white" placeholder="How can we help you?"></textarea>
              </div>
              
              <button type="submit" className="w-full bg-[#185FA5] hover:bg-[#0C447C] text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Contact
