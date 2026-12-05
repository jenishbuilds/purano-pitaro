import Link from 'next/link';
import { site } from '@/config/site';

export function Footer() {
  return (
    <footer className="relative bg-ink overflow-hidden pt-20 lg:pt-28 pb-12 text-paper/70">
      
      {/* 1. Background Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(60%_40%_at_15%_20%,rgba(201,165,91,0.1)_0%,transparent_60%)]"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(50%_40%_at_85%_80%,rgba(201,165,91,0.07)_0%,transparent_60%)]"></div>
      </div>

      {/* 2. Grain Overlay */}
      <div className="absolute inset-0 opacity-20 mix-blend-multiply pointer-events-none z-0" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
        
        {/* 3. Giant Watermark */}
        <div className="mb-12 lg:mb-20 font-fell text-[clamp(3.5rem,14vw,13rem)] leading-[0.82] tracking-tight text-gold-lt/10 whitespace-nowrap overflow-hidden pointer-events-none select-none">
          Purano <em className="italic text-oxblood/20">Pitaro</em> · MCMXXIV
        </div>

        {/* 4. Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16 border-b border-gold-lt/20">
          
          {/* Brand Column (Takes up 2 columns on large screens) */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-4 mb-6 group w-fit">
              <span className="w-12 h-12 rounded-full border border-gold-lt/40 flex items-center justify-center font-fell-sc text-[11px] tracking-widest text-gold-lt group-hover:bg-gold-lt/10 transition-colors">
                PP
              </span>
              <h4 className="font-fell text-3xl lg:text-4xl text-paper">
                Purano <em className="italic text-gold-lt">Pitaro</em>
              </h4>
            </Link>
            <p className="font-garamond italic text-lg lg:text-xl text-paper/60 max-w-sm leading-relaxed">
              A private assemblage of authentic antiques from across the Indian subcontinent — sourced directly from estates, artisans, and heritage families.
            </p>
            <p className="mt-8 font-fell-sc text-[10px] tracking-ultra uppercase text-gold-lt">
              Est. MCMXXIV · Bombay
            </p>
          </div>

          {/* Index Links */}
          <div>
            <h5 className="font-fell-sc text-[10px] tracking-ultra uppercase text-gold-lt mb-6">Index</h5>
            <ul className="space-y-4 font-garamond text-lg text-paper/70 italic">
              <li>
                <Link href="/" className="hover:text-gold-lt transition-colors">Collection</Link>
              </li>
              <li>
                <Link href="/archive" className="hover:text-gold-lt transition-colors">Archive</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-lt transition-colors">Heritage</Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-gold-lt transition-colors">Correspond</Link>
              </li>
            </ul>
          </div>

          {/* Elsewhere / Contact Links */}
          <div>
            <h5 className="font-fell-sc text-[10px] tracking-ultra uppercase text-gold-lt mb-6">Elsewhere</h5>
            <ul className="space-y-4 font-garamond text-lg text-paper/70 italic">
              <li>
                <a href="https://instagram.com/puranopitaro" target="_blank" rel="noreferrer" className="hover:text-gold-lt transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="mailto:hello@puranopitaro.com" className="hover:text-gold-lt transition-colors">
                  Sayhi@puranopitaro.com
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noreferrer" className="hover:text-gold-lt transition-colors">
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 5. Bottom Bar (Finis) */}
        <div className="pt-10 flex flex-col-reverse md:flex-row items-center justify-between gap-8">
          <p className="font-garamond italic text-sm text-paper/40 text-center md:text-left">
            © MCMXXIV–MMXXVI · Purano Pitaro. All rights reserved.
          </p>
          
          <div className="flex items-center gap-5">
            <span className="w-14 h-px bg-gold-lt/40"></span>
            <span className="font-fell text-2xl text-gold-lt">Finis</span>
            <span className="w-14 h-px bg-gold-lt/40"></span>
          </div>
        </div>
        
        {/* 6. Colophon / Typography note */}
        <p className="mt-12 text-center font-cinzel text-[9px] md:text-[10px] tracking-ultra uppercase text-paper/30">
          Set in IM Fell English · Cinzel · EB Garamond
        </p>

      </div>
    </footer>
  );
}