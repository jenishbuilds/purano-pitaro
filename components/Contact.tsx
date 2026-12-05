export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-[#E8DCC0] relative">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        
        {/* Main Dark CTA Panel - Explicit background color to ensure visibility */}
        <div 
          className="relative overflow-hidden p-[clamp(2.5rem,6vw,5rem)] shadow-[0_0_0_1px_rgba(184,147,69,0.35),inset_0_0_0_1px_rgba(184,147,69,0.18),0_40px_80px_-40px_rgba(0,0,0,0.6)]"
          style={{
            backgroundColor: '#231E14',
            backgroundImage: `
              radial-gradient(circle at 15% 20%, rgba(184,147,69,.10) 0%, transparent 40%),
              radial-gradient(circle at 85% 80%, rgba(184,147,69,.07) 0%, transparent 40%),
              repeating-linear-gradient(60deg, rgba(255,255,255,.012) 0 2px, transparent 2px 4px),
              repeating-linear-gradient(-60deg, rgba(0,0,0,.06) 0 2px, transparent 2px 4px)
            `
          }}
        >
          
          {/* Inner thin border */}
          <div className="absolute inset-3.5 border border-[#B89345]/20 pointer-events-none"></div>

          {/* Corner Ornaments */}
          <span className="absolute top-6 left-6 text-[#B89345] text-sm z-10">❦</span>
          <span className="absolute top-6 right-6 text-[#B89345] text-sm z-10">❦</span>
          <span className="absolute bottom-6 left-6 text-[#B89345] text-sm z-10">❦</span>
          <span className="absolute bottom-6 right-6 text-[#B89345] text-sm z-10">❦</span>

          <div className="relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Side: Text Content */}
            <div className="lg:col-span-6">
              <div className="font-cinzel text-[10px] tracking-[0.42em] uppercase text-[#B89345] mb-4">
                Section the Fifth
              </div>
              
              <h2 className="font-fell text-3xl sm:text-4xl lg:text-5xl text-[#E8DCC0] leading-tight">
                Join the <em className="italic text-[#B89345]">Collector's Circle</em>
              </h2>
              
              <p className="mt-6 font-garamond italic text-lg text-[#E8DCC0]/60 max-w-md leading-relaxed">
                Receive first sight of new arrivals, private viewings, and stories from the archive. No noise — only objects worth your attention.
              </p>

              {/* Contact Details */}
              <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
                <div>
                  <div className="font-fell-sc text-[9px] tracking-[0.2em] uppercase text-[#E8DCC0]/40 mb-2">
                    By Post
                  </div>
                  <a href="mailto:hello@puranopitaro.com" className="italic text-[#E8DCC0]/90 hover:text-[#B89345] transition-colors">
                    hello@puranopitaro.com
                  </a>
                </div>
                <div>
                  <div className="font-fell-sc text-[9px] tracking-[0.2em] uppercase text-[#E8DCC0]/40 mb-2">
                    By Wire
                  </div>
                  <a href="tel:+911234567890" className="italic text-[#E8DCC0]/90 hover:text-[#B89345] transition-colors">
                    +91 12345 67890
                  </a>
                </div>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="lg:col-span-6">
              <form className="space-y-3">
                <input 
                  type="text" 
                  placeholder="As you would sign a letter" 
                  className="w-full h-14 px-5 bg-[#E8DCC0]/5 border border-[#B89345]/30 rounded-sm text-[#E8DCC0] font-garamond text-lg placeholder-[#E8DCC0]/40 placeholder:italic focus:outline-none focus:border-[#B89345] focus:bg-[#E8DCC0]/10 focus:ring-4 focus:ring-[#B89345]/15 transition-all"
                  suppressHydrationWarning 
                />
                
                <input 
                  type="email" 
                  placeholder="you@your-domain.com" 
                  className="w-full h-14 px-5 bg-[#E8DCC0]/5 border border-[#B89345]/30 rounded-sm text-[#E8DCC0] font-garamond text-lg placeholder-[#E8DCC0]/40 placeholder:italic focus:outline-none focus:border-[#B89345] focus:bg-[#E8DCC0]/10 focus:ring-4 focus:ring-[#B89345]/15 transition-all" 
                />
                
                <textarea 
                  rows={3} 
                  placeholder="Brass, wood, textile, stone — or a particular era…" 
                  className="w-full py-4 px-5 bg-[#E8DCC0]/5 border border-[#B89345]/30 rounded-sm text-[#E8DCC0] font-garamond text-lg placeholder-[#E8DCC0]/40 placeholder:italic focus:outline-none focus:border-[#B89345] focus:bg-[#E8DCC0]/10 focus:ring-4 focus:ring-[#B89345]/15 transition-all resize-none"
                ></textarea>

                <button 
                  type="submit" 
                  className="w-full h-14 bg-[#E8DCC0] text-[#231E14] font-fell-sc text-[11px] tracking-[0.2em] uppercase hover:bg-[#DBCBAA] transition-colors flex items-center justify-center gap-3 group"
                >
                  Seal &amp; Send
                  <span className="inline-block h-px w-6 bg-[#231E14] group-hover:w-10 transition-all duration-300"></span>
                </button>
                
                <p className="font-fell-sc text-[9px] tracking-[0.2em] uppercase text-center pt-2 text-[#E8DCC0]/40">
                  We reply within two business days
                </p>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}