'use client';

import { useEffect, useRef } from 'react';

// --- MEDALLION COMPONENT (OXBLOOD RED & SCALED DOWN) ---
const CSS = `
.pp-spin{transform-origin:100px 100px;animation:ppSpin 70s linear infinite}
@keyframes ppSpin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.pp-spin{animation:none}}
`;

function Medallion() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-auto drop-shadow-xl" role="img" aria-label="Purano Pitaro seal, established 1924">
      <defs>
        <path id="ppRing" d="M100,100 m-79,0 a79,79 0 1,1 158,0 a79,79 0 1,1 -158,0" />
        {/* Deep oxblood red, matches the #6B2A2A accent used in the text */}
        <radialGradient id="ppDisc" cx="32%" cy="28%" r="72%">
          <stop offset="0" stopColor="#8b3b3b" />
          <stop offset="0.48" stopColor="#6b2a2a" />
          <stop offset="1" stopColor="#3e1616" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="97" fill="url(#ppDisc)" stroke="#B89345" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="92" fill="none" stroke="#B89345" strokeOpacity=".45" strokeWidth=".6" />
      <g className="pp-spin">
  <text
    fill="#E3C777"
    fontFamily="Cinzel, serif"
    fontSize="12"
    fontWeight="400"
    letterSpacing="1.4"
  >
    <textPath
      href="#ppRing"
      textLength="488"
      lengthAdjust="spacingAndGlyphs"
    >
      PURANO PITARO ❦ PURVEYORS OF ANTIQUES ❦ EST. MCMXXIV ❦ BOMBAY ❦
    </textPath>
  </text>
</g>
      <circle cx="100" cy="100" r="60" fill="none" stroke="#B89345" strokeOpacity=".5" strokeWidth=".8" />
      <circle cx="100" cy="100" r="56" fill="none" stroke="#B89345" strokeOpacity=".25" strokeWidth=".6" />
      <text x="100" y="98" textAnchor="middle" fill="#E3C777" fontFamily="'IM Fell English', serif" fontSize="34">PP</text>
      <text x="100" y="124" textAnchor="middle" fill="#B89345" fontFamily="Cinzel, serif" fontSize="12" letterSpacing="4">1924</text>
    </svg>
  );
}

export function Prospectus() {
  const root = useRef<HTMLElement>(null);

  // Reveal animation observer (kept from your original code)
  useEffect(() => {
    const els = Array.from(root.current ? root.current.querySelectorAll('[data-r]') : []);
    const show = (el: Element) => el.classList.add('in');
    
    if (!('IntersectionObserver' in window)) {
      els.forEach(show);
      return undefined;
    }
    
    const io = new IntersectionObserver(
      (list) =>
        list.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} className="relative py-24 lg:py-40 paper-deep grain overflow-hidden border-b border-[#5C4E36]/20">
      
      {/* Include the custom animation CSS */}
      <style>{CSS}</style>

      {/* Decorative background line grid to give an architectural feel */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(to_right,#5E4718_1px,transparent_1px)] bg-[size:10%_100%] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Top Header - Left aligned for an editorial feel */}
        <div className="flex flex-col items-start mb-16 lg:mb-24" data-r>
          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-px bg-[#5E4718]/60"></span>
            <p className="font-cinzel text-[10px] tracking-[0.4em] uppercase text-[#5E4718]">
              Section the First · The Manifesto
            </p>
          </div>
        </div>

        {/* Main Layout: Asymmetric split */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Massive Typography Quote */}
          <div className="lg:col-span-7 relative z-10" data-r>
            <h3 className="font-fell text-[2.5rem] sm:text-5xl lg:text-[4.5rem] text-[#231E14] leading-[1.1] tracking-tight relative">
              {/* Decorative floating quote */}
              <span className="absolute -top-16 -left-8 lg:-top-24 lg:-left-12 font-cinzel text-[#8A6B2E]/15 text-[10rem] lg:text-[16rem] leading-none select-none pointer-events-none">
                “
              </span>
              
              <span className="relative z-10">
                We broker <em className="font-garamond italic text-[#6B2A2A] font-normal">quiet reunions</em> between objects and the homes meant to hold them.
              </span>
            </h3>
            
            <div className="mt-12 flex items-center gap-5 relative z-10">
              <span className="w-16 h-px bg-[#5E4718]/50"></span>
              <span className="font-fell-sc text-[11px] tracking-[0.25em] uppercase text-[#5C4E36]">
                The Purano Philosophy
              </span>
            </div>
          </div>

          {/* Right Side: The Vertical Narrative */}
          <div className="lg:col-span-5 relative lg:border-l lg:border-[#5E4718]/20 lg:pl-12 mt-12 lg:mt-0" data-r style={{ '--rd': '120ms' } as React.CSSProperties}>
            
            {/* THE OXBLOOD MEDALLION - Top Right Placement */}
            <div className="absolute -top-20 -right-4 lg:-right-8 w-24 lg:w-32 z-20 pointer-events-none">
              <Medallion />
            </div>

            {/* Decorative corner asterisk */}
            <span className="absolute -top-6 -left-3 lg:-left-4 text-[#8A6B2E] text-lg hidden lg:block">✻</span>

            <div className="space-y-8 relative z-10">
              <p className="font-garamond text-lg sm:text-xl text-[#3A3021] leading-[1.8]">
                For four generations our family has travelled the subcontinent — from the brass-works of Moradabad to the blue-pottery kilns of Jaipur — seeking objects that carry memory in their grain.
              </p>
              
              <p className="font-garamond text-lg sm:text-xl text-[#3A3021] leading-[1.8]">
                Every piece in our archive is authenticated, documented, and offered as a singular treasure. When it finds its home, it shall not return.
              </p>
            </div>

            <div className="mt-12 pt-8 border-t border-[#5E4718]/20 flex items-center justify-between relative z-10">
              <div>
                <span className="font-fell-sc text-[9px] tracking-[0.3em] uppercase text-[#5C4E36]/60 block mb-1">Curated by</span>
                <span className="font-hand text-3xl lg:text-4xl text-[#6B2A2A]">The Purano Family</span>
              </div>
              <div className="text-right">
                <span className="font-cinzel text-[10px] tracking-widest text-[#5E4718] block">Est.</span>
                <span className="font-cinzel text-xl text-[#231E14]">1924</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}