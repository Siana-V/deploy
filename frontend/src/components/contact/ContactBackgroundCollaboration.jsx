import React from 'react'

const ContactBackgroundCollaboration = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* High-End Realistic Professional Collaboration Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      >
        <source 
          src="https://video.wixstatic.com/video/11062b_cb01ce9047b74457a4e03063f283c706/1080p/mp4/file.mp4" 
          type="video/mp4" 
        />
        <source 
          src="https://video.wixstatic.com/video/11062b_9f95267104b2450ba5600c6d573d8383/1080p/mp4/file.mp4" 
          type="video/mp4" 
        />
        {/* Quality Fallback Image */}
        <img 
          src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&q=80&fit=crop" 
          alt="Professional workspace collaboration"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </video>

      {/* LIGHT DARKENING LAYER FOR READABILITY */}
      <div className="absolute inset-0 bg-[#020617]/40" />
      
      {/* SOFT VIGNETTE TO FOCUS CONTENT */}
      <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.5)]" />
    </div>
  )
}

export default ContactBackgroundCollaboration
