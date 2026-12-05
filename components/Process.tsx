export function Process() {
  return (
    <section 
      id="process" 
      className="py-20 md:py-32 binding grain text-paper relative overflow-hidden"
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
      {/* Ornamental Borders */}
      <div 
        className="absolute inset-4 lg:inset-8 pointer-events-none z-0" 
        style={{ border: '1px solid rgba(184,147,69,.28)' }}
      ></div>
      <div 
        className="absolute inset-[18px] lg:inset-[36px] pointer-events-none z-0" 
        style={{ border: '1px solid rgba(184,147,69,.14)' }}
      ></div>

      {/* Corner Ornaments */}
      <span className="absolute top-6 lg:top-10 left-6 lg:left-10 text-gold-lt text-base lg:text-xl z-10">❦</span>
      <span className="absolute top-6 lg:top-10 right-6 lg:right-10 text-gold-lt text-base lg:text-xl z-10">❦</span>
      <span className="absolute bottom-6 lg:bottom-10 left-6 lg:left-10 text-gold-lt text-base lg:text-xl z-10">❦</span>
      <span className="absolute bottom-6 lg:bottom-10 right-6 lg:right-10 text-gold-lt text-base lg:text-xl z-10">❦</span>

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14 md:mb-20">
          <div className="font-cinzel text-[11px] tracking-[0.32em] uppercase mb-4" style={{ color: '#B89345' }}>
            Section the Fourth · Process
          </div>
          <h2 className="font-fell text-3xl sm:text-4xl lg:text-[clamp(1.85rem,5vw,4rem)] leading-[1.06] gilt">
            From estate to your <em className="italic">home</em>
          </h2>
          <p className="font-garamond text-base sm:text-lg mt-6 italic" style={{ color: 'rgba(232,220,192,.55)' }}>
            A quiet, careful journey. Every piece passes through four hands before it reaches yours.
          </p>
        </div>

        {/* 4-Column Grid */}
        <div 
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px" 
          style={{ backgroundColor: 'rgba(184,147,69,.22)' }}
        >
          
          {/* Step I */}
          <div className="p-7 md:p-9 transition-colors duration-500 hover:bg-[#1E1B14]" style={{ backgroundColor: '#231E14' }}>
            <div className="flex items-center justify-between mb-10">
              <span className="font-cinzel text-[13px] tracking-[0.2em]" style={{ color: '#B89345' }}>I</span>
              <svg className="w-5 h-5" style={{ color: 'rgba(232,220,192,.3)' }} fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3" strokeLinecap="round"/>
              </svg>
            </div>
            <h3 className="font-fell text-[22px] mb-3" style={{ color: '#E8DCC0' }}>Source</h3>
            <p className="font-garamond italic text-[15px] leading-relaxed" style={{ color: 'rgba(232,220,192,.55)' }}>
              We travel to estates, artisans and heritage families across the subcontinent to find pieces with true provenance.
            </p>
          </div>

          {/* Step II */}
          <div className="p-7 md:p-9 transition-colors duration-500 hover:bg-[#1E1B14]" style={{ backgroundColor: '#231E14' }}>
            <div className="flex items-center justify-between mb-10">
              <span className="font-cinzel text-[13px] tracking-[0.2em]" style={{ color: '#B89345' }}>II</span>
              <svg className="w-5 h-5" style={{ color: 'rgba(232,220,192,.3)' }} fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18z" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="font-fell text-[22px] mb-3" style={{ color: '#E8DCC0' }}>Authenticate</h3>
            <p className="font-garamond italic text-[15px] leading-relaxed" style={{ color: 'rgba(232,220,192,.55)' }}>
              Each object is examined, dated, and documented with its history and material composition.
            </p>
          </div>

          {/* Step III */}
          <div className="p-7 md:p-9 transition-colors duration-500 hover:bg-[#1E1B14]" style={{ backgroundColor: '#231E14' }}>
            <div className="flex items-center justify-between mb-10">
              <span className="font-cinzel text-[13px] tracking-[0.2em]" style={{ color: '#B89345' }}>III</span>
              <svg className="w-5 h-5" style={{ color: 'rgba(232,220,192,.3)' }} fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="font-fell text-[22px] mb-3" style={{ color: '#E8DCC0' }}>Present</h3>
            <p className="font-garamond italic text-[15px] leading-relaxed" style={{ color: 'rgba(232,220,192,.55)' }}>
              Photographed in natural light, described honestly, and offered with full disclosure of wear.
            </p>
          </div>

          {/* Step IV */}
          <div className="p-7 md:p-9 transition-colors duration-500 hover:bg-[#1E1B14]" style={{ backgroundColor: '#231E14' }}>
            <div className="flex items-center justify-between mb-10">
              <span className="font-cinzel text-[13px] tracking-[0.2em]" style={{ color: '#B89345' }}>IV</span>
              <svg className="w-5 h-5" style={{ color: 'rgba(232,220,192,.3)' }} fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9 22V12h6v10" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="font-fell text-[22px] mb-3" style={{ color: '#E8DCC0' }}>Place</h3>
            <p className="font-garamond italic text-[15px] leading-relaxed" style={{ color: 'rgba(232,220,192,.55)' }}>
              Packed with care and shipped worldwide. Once it finds its home, it does not return.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}