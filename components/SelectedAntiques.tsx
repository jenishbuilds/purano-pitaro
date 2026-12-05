'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const collectionItems = [
  { id: 'II', name: 'Chapati Box', meta: 'Brass · 2.5L · MCMLXXVIII', price: '₹ 8,000', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-06-29at9.10.24AM_3.jpg?v=1782709344' },
  { id: 'III', name: 'Heavy Khalbatta', meta: 'Brass · MCMLXIII', price: '₹ 6,000', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-06-12at4.12.58PM_1.jpg?v=1781274333' },
  { id: 'IV', name: 'Kalash & Pyala', meta: 'Turned brass · traditional', price: '₹ 7,500', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-06-12at4.12.58PM_2.jpg?v=1781274333' },
  { id: 'V', name: 'Kamandal & Gangajal', meta: 'Brass · MCMLXXIII', price: '₹ 6,500', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-06-29at9.10.24AM.jpg?v=1782709344' },
  { id: 'VI', name: 'Kalash Pair · 1L Each', meta: 'Brass · MCMLXXII', price: '₹ 7,000', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-09-11at11.18.21AM_1.jpg?v=1789133524' },
  { id: 'VII', name: '1.5L Cha Patra', meta: 'Gujarat · Shakuntala', price: '₹ 4,000', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/87C69A32-4EB0-4321-8D06-CF2B0A20FFB7.png?v=1775736900' },
  { id: 'VIII', name: '1 Payali Grain Measure', meta: 'Bombay · stamped brass', price: '₹ 5,600', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-09-11at11.18.22AM.jpg?v=1789133300' },
  { id: 'IX', name: 'Engraved Dabba Pair', meta: 'Brass · 1.038 kg pair', price: '₹ 9,000', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-06-12at4.12.59PM_2.jpg?v=1781274333' },
];

export function SelectedAntiques() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const section = sectionRef.current;
    const track = trackRef.current;
    const bar = barRef.current;
    if (!section || !track || !bar) return;

    let maxTranslate = 0;

    const setup = () => {
      const trackWidth = track.scrollWidth;
      const viewWidth = window.innerWidth;
      maxTranslate = Math.max(0, trackWidth - viewWidth + 80);
      section.style.height = `${window.innerHeight + maxTranslate}px`;
    };

    const handleScroll = () => {
      if (!section || !track || !bar) return;
      const rect = section.getBoundingClientRect();
      const totalScrollable = section.offsetHeight - window.innerHeight;
      let progress = -rect.top / totalScrollable;
      progress = Math.max(0, Math.min(1, progress));
      track.style.transform = `translate3d(-${progress * maxTranslate}px, 0, 0)`;
      bar.style.width = `${progress * 100}%`;
    };

    setup();
    window.addEventListener('resize', setup);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('resize', setup);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMobile]);

  return (
    <section
      ref={sectionRef}
      id="collection"
      className="relative bg-paper-deep grain py-16"
    >
      {/*
        KEY FIXES:
        1. h-[100svh] instead of h-screen — stable on mobile browsers (no URL-bar jump)
        2. justify-between — header pushed to top, progress bar to bottom, track in middle
        3. No overflow-hidden on the column — nothing gets clipped
        4. Each child is shrink-0 so flex doesn't squash them
        5. py smaller on mobile so content fits
      */}
      <div className="sticky top-0 dvh-100 flex flex-col justify-between overflow-visible py-6 md:py-10 lg:py-14">

        {/* Header — shrink-0 keeps it full height */}
        <div className="shrink-0 px-6 md:px-12 lg:px-20 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="font-cinzel text-[10px] tracking-ultra uppercase text-gold-dk">
              ii — The Collection
            </div>
            <h2 className="mt-2 md:mt-3 font-fell text-3xl sm:text-4xl md:text-5xl lg:text-6xl ink-bleed">
              Selected <em className="italic text-oxblood">works</em>
            </h2>
          </div>
          <p className="font-garamond italic text-ink-3 max-w-xs md:text-right hidden md:block">
            Scroll to browse. Each treasure is one of one.
          </p>
        </div>

        {/* Track — this is the ONLY thing that needs horizontal clipping, and it's on the flex row itself */}
        <div className="flex-1 min-h-0 flex items-center py-4 md:py-8">
          <div
            ref={trackRef}
            className={`
              flex gap-4 md:gap-6 px-6 md:px-12 lg:px-20 w-full will-change-transform
              ${isMobile ? 'overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4' : ''}
            `}
          >
            {collectionItems.map((item) => (
              <article
                key={item.id}
                className={`
                  hcard flex-shrink-0 w-[72vw] sm:w-[50vw] md:w-[32vw] lg:w-[20vw] max-w-[300px] group
                  ${isMobile ? 'snap-start' : ''}
                `}
              >
                {/* Image — 3:4, smaller footprint */}
                <div className="relative aspect-[3/4] bg-paper-2 overflow-hidden shadow-[0_16px_40px_-28px_rgba(20,17,12,0.6)]">
                  <span className="absolute top-3 left-3 z-10 px-2 py-1 bg-paper/90 text-ink-2 font-cinzel text-[9px] tracking-widest backdrop-blur-sm">
                    {item.id}
                  </span>
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 72vw, (max-width: 768px) 50vw, (max-width: 1024px) 32vw, 20vw"
                    className="object-cover sepia-[.3] saturate-[.72] contrast-[1.06] brightness-[.95] hue-rotate-[-8deg] transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(20,17,12,0.28)_100%)]"></div>
                </div>

                {/* Text — tight but complete */}
                <div className="pt-3">
                  <h3 className="font-fell text-lg md:text-xl text-ink leading-tight group-hover:text-oxblood transition-colors">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-fell-sc text-[9px] md:text-[10px] tracking-wide3 uppercase text-ink-3">
                    {item.meta}
                  </p>
                  <div className="mt-2 pt-2 border-t border-ink-3/20 flex justify-between items-baseline">
                    <span className="font-cinzel text-sm md:text-base text-ink">{item.price}</span>
                    <span className="font-fell-sc text-[9px] md:text-[10px] tracking-wide3 uppercase text-ink-3 group-hover:text-oxblood transition-colors">
                      Enquire →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Progress Bar — shrink-0 keeps it visible at bottom */}
        <div className="shrink-0 mx-auto w-[280px] md:w-[420px] h-[1px] bg-ink-3/20 relative hidden md:block">
          <div ref={barRef} className="absolute top-0 left-0 h-full bg-ink w-0 transition-none" />
        </div>
      </div>
    </section>
  );
}