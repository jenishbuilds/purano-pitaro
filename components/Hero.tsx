'use client';

export function Hero() {
  return (
    <section className="relative w-full py-24 lg:py-32 overflow-hidden bg-[#E8DCC0]">
      
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(60%_45%_at_78%_8%,rgba(184,147,69,0.14)_0%,transparent_70%),radial-gradient(45%_55%_at_8%_92%,rgba(107,42,42,0.08)_0%,transparent_70%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Column: Text */}
          <div>
            {/* Pill - Uses font-fell-sc (IM Fell English SC) */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-[#5E4718]/20 bg-[#E8DCC0]/60 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#5E4718] animate-pulse" />
              <span className="font-fell-sc text-[10px] tracking-[0.2em] uppercase text-[#3A3021]">Est. MCMXXIV · Bombay, India</span>
            </div>

            {/* Headline - Uses font-fell (IM Fell English) */}
            <h1 className="font-fell text-5xl sm:text-6xl lg:text-[5rem] leading-[1.05] text-[#1A1610]">
              <span className="block overflow-hidden pb-1">
                <span className="block animate-[slideUp_1s_ease-out_0.1s_both]">Objects that</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="block animate-[slideUp_1s_ease-out_0.2s_both]">
                  <em className="italic text-[#6B2A2A] pr-2">outlive</em> their
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="block animate-[slideUp_1s_ease-out_0.3s_both]">makers.</span>
              </span>
            </h1>

            {/* Paragraph - Uses font-garamond (EB Garamond) */}
            <p className="mt-8 text-lg lg:text-xl italic text-[#3A3021] max-w-lg leading-relaxed font-garamond">
              A private assemblage of authentic Indian antiques — brass, wood, textile and stone — each carrying the quiet weight of history. Selected with reverence. Offered one at a time.
            </p>

            {/* Buttons - Uses font-fell-sc (IM Fell English SC) */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#collection" className="inline-flex items-center justify-center h-12 px-8 bg-[#231E14] text-[#E8DCC0] font-fell-sc text-[11px] tracking-[0.28em] uppercase transition-transform hover:-translate-y-1 hover:bg-black">
                Explore the Collection
                <svg className="ml-2 w-3 h-3" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9"/></svg>
              </a>
              <a href="#story" className="inline-flex items-center justify-center h-12 px-8 border border-[#5E4718]/30 text-[#231E14] font-fell-sc text-[11px] tracking-[0.28em] uppercase transition-colors hover:bg-[#DBCBAA]">
                Our Story
              </a>
            </div>

            {/* Stats - Uses font-fell for numbers, font-fell-sc for labels */}
            <div className="mt-16 flex flex-wrap items-center gap-8 md:gap-12">
              <div>
                <div className="font-fell text-3xl text-[#231E14]">100</div>
                <div className="font-fell-sc text-[10px] tracking-[0.2em] uppercase text-[#5C4E36] mt-2">Years curating</div>
              </div>
              <div className="hidden sm:block w-px h-10 bg-[#5E4718]/20"></div>
              <div>
                <div className="font-fell text-3xl text-[#231E14]">1.2k+</div>
                <div className="font-fell-sc text-[10px] tracking-[0.2em] uppercase text-[#5C4E36] mt-2">Heirlooms placed</div>
              </div>
              <div className="hidden sm:block w-px h-10 bg-[#5E4718]/20"></div>
              <div>
                <div className="font-fell text-3xl text-[#231E14]">2k+</div>
                <div className="font-fell-sc text-[10px] tracking-[0.2em] uppercase text-[#5C4E36] mt-2">Collectors worldwide</div>
              </div>
            </div>
          </div>

          {/* Right Column: Image & Badges */}
          <div className="relative w-full max-w-lg mx-auto lg:ml-auto lg:mr-0 mt-16 lg:mt-0">
            
            {/* The Main Image Plate */}
            <div className="relative p-3 bg-[#E8DCC0] shadow-[0_30px_60px_-28px_rgba(35,30,20,0.6)] border border-[#5E4718]/30">
              <div className="absolute inset-1.5 border border-[#5E4718]/20 pointer-events-none z-20"></div>
              <div className="absolute inset-3 border border-[#5E4718]/10 pointer-events-none z-20"></div>
              
              <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5] overflow-hidden bg-[#DBCBAA]">
                <img 
                  src="https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-09-11at11.18.20AM.jpg?v=1789133524"
                  alt="Antique brass turtle and swan set"
                  className="w-full h-full object-cover sepia-[.32] saturate-[.72] contrast-[1.06] brightness-[.96]"
                />
                {/* Vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(35,30,20,0.34)_100%)]"></div>
              </div>
            </div>

            {/* Badge 1: Top Left - Uses font-fell and font-fell-sc */}
            <div className="absolute -left-4 lg:-left-8 top-12 z-30 p-4 bg-[#E8DCC0]/95 backdrop-blur border border-[#5E4718]/40 shadow-xl hidden sm:block animate-[float_5s_ease-in-out_infinite]">
              <div className="absolute inset-1 border border-[#5E4718]/20 pointer-events-none"></div>
              <div className="font-fell-sc text-[9px] tracking-[0.2em] uppercase text-[#5C4E36] relative z-10">Featured</div>
              <div className="font-fell text-lg text-[#231E14] mt-1 relative z-10">Turtle & Swan</div>
              <div className="font-cinzel text-[10px] tracking-[0.2em] text-[#5E4718] mt-1 relative z-10">Brass · Bombay</div>
            </div>

            {/* Badge 2: Bottom Right - Uses font-fell and font-fell-sc */}
            <div className="absolute -right-4 lg:-right-6 bottom-16 z-30 p-4 bg-[#E8DCC0]/95 backdrop-blur border border-[#5E4718]/40 shadow-xl hidden sm:flex items-center gap-3 animate-[float_5s_ease-in-out_infinite_1.5s]">
              <span className="w-2 h-2 rounded-full bg-[#5E7A6B]"></span>
              <div>
                <div className="font-fell-sc text-[10px] tracking-[0.2em] uppercase text-[#231E14]">Available now</div>
                <div className="italic text-[13px] text-[#5C4E36] font-garamond">One of one</div>
              </div>
            </div>

            {/* Wax Seal - Uses font-fell and font-fell-sc */}
            <div className="absolute -top-8 -left-6 lg:-top-10 lg:-left-10 w-24 h-24 rounded-full bg-[radial-gradient(circle_at_32%_28%,#8B3B3B_0%,#6B2A2A_48%,#3E1616_100%)] shadow-2xl flex flex-col items-center justify-center text-[#E8DCC0] z-40 hidden md:flex -rotate-12 border-[3px] border-[#E8DCC0]/10">
               <div className="absolute inset-2 rounded-full border border-dashed border-[#E8DCC0]/40"></div>
               <span className="font-fell-sc text-[10px] tracking-[0.2em] z-10">Est.</span>
               <span className="font-fell text-xl tracking-widest my-0.5 z-10">1924</span>
            </div>
          </div>

        </div>

        {/* Scroll Cue - Uses font-fell-sc */}
        <div className="mt-24 flex flex-col items-center gap-4">
          <span className="font-fell-sc text-[10px] tracking-[0.3em] uppercase text-[#5C4E36]">Turn the Page</span>
          <div className="w-px h-14 bg-gradient-to-b from-[#5C4E36] to-transparent"></div>
        </div>
      </div>
    </section>
  );
}