'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Dummy data matching your proper.html so you can see the exact design
const collectionItems = [
  { id: '004', category: 'storage', title: 'Peetal Engraved Dabba Pair', meta: 'Brass · 1.038 kg pair', price: '₹9k', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-06-12at4.12.59PM_2.jpg?v=1781274333' },
  { id: '005', category: 'ritual', title: 'Kalash with Pyala', meta: 'Turned brass · traditional', price: '₹7.5k', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-06-12at4.12.58PM_2.jpg?v=1781274333' },
  { id: '006', category: 'ritual', title: 'Kamandal & Gangajal', meta: 'Brass · circa MCMLXXIII', price: '₹6.5k', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-06-29at9.10.24AM.jpg?v=1782709344' },
  { id: '007', category: 'ritual', title: 'Kalash Pair — 1L Each', meta: 'Brass · MCMLXXII', price: '₹7k', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-09-11at11.18.21AM_1.jpg?v=1789133524' },
  { id: '008', category: 'kitchen', title: '1.5L Cha Patra', meta: 'Gujarat · Shakuntala form', price: '₹4k', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/87C69A32-4EB0-4321-8D06-CF2B0A20FFB7.png?v=1775736900' },
  { id: '009', category: 'measure', title: '1 Payali Grain Measure', meta: 'Bombay · stamped brass', price: '₹5.6k', img: 'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-09-11at11.18.22AM.jpg?v=1789133300' },
];

const filters = [
  { label: 'All works', value: 'all' },
  { label: 'Ritual', value: 'ritual' },
  { label: 'Kitchen', value: 'kitchen' },
  { label: 'Storage', value: 'storage' },
  { label: 'Measures', value: 'measure' },
];

export function Collection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredItems = activeFilter === 'all' 
    ? collectionItems 
    : collectionItems.filter(item => item.category === activeFilter);

  return (
    <section id="collection" className="py-20 md:py-32 paper grain relative">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <div>
            <div className="font-cinzel text-[11px] tracking-wide3 uppercase text-gold-dk mb-4">
              Section the Third · The Collection
            </div>
            <h2 className="font-fell text-3xl sm:text-4xl lg:text-[clamp(1.85rem,5vw,4rem)] ink-bleed max-w-2xl leading-[1.06]">
              Selected works from the <em className="italic text-oxblood">archive</em>
            </h2>
          </div>
          <p className="font-garamond text-base sm:text-lg max-w-sm text-ink-3 md:text-right italic">
            One of one. Once claimed, it shall not return.
          </p>
        </div>

        {/* Fleuron Divider */}
        <div className="flex items-center gap-4 mb-10 md:mb-14">
          <span className="h-[1px] bg-amber-950 flex-1"></span>
          <span className="text-gold-dk text-sm">❦</span>
          <span className="h-[1px] bg-amber-950 flex-1"></span>
        </div>

        {/* Filters */}
        <div className="flex gap-2 md:gap-3 mb-10 md:mb-14 overflow-x-auto no-sb pb-1">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-5 py-2.5 font-fell-sc text-[11px] tracking-[0.24em] uppercase rounded-sm transition-all duration-300 whitespace-nowrap ${
                activeFilter === f.value
                  ? 'bg-ink text-paper border-ink shadow-[0_10px_22px_-14px_rgba(35,30,20,0.9)]'
                  : 'bg-paper-2/35 border border-line text-ink-3 hover:border-ink-3 hover:text-ink hover:bg-paper-2/60'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {filteredItems.map((item, idx) => (
            <article 
              key={item.id} 
              className="group relative bg-paper-2 rounded-sm overflow-hidden transition-all duration-700 hover:-translate-y-1.5 shadow-[0_0_0_1px_rgba(94,71,24,0.32),inset_0_0_0_1px_rgba(94,71,24,0.08),0_14px_34px_-22px_rgba(35,30,20,0.5)] hover:shadow-[0_0_0_1px_rgba(94,71,24,0.55),inset_0_0_0_1px_rgba(94,71,24,0.14),0_34px_60px_-32px_rgba(35,30,20,0.7)] animate-[fadeIn_0.7s_ease-out]"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-3">
                <span className="absolute top-3.5 left-3.5 z-10 px-3 py-1.5 font-fell-sc text-[9.5px] tracking-[0.24em] uppercase bg-paper/90 backdrop-blur border border-gold-dk/40 text-ink-2 rounded-sm">
                  Lot {item.id}
                </span>
                
                {/* Image */}
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105 sepia-[.3] saturate-[.72] contrast-[1.06] brightness-[.96] hue-rotate-[-8deg] group-hover:sepia-[.14] group-hover:saturate-[.92] group-hover:brightness-100 group-hover:hue-rotate-[-3deg]"
                />

                {/* Vignette Overlay */}
                <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(35,30,20,0.3)_100%),linear-gradient(to_top,rgba(35,30,20,0.22)_0%,transparent_34%)]"></div>

                {/* Hover CTA */}
                <div className="absolute left-3.5 right-3.5 bottom-3.5 z-20 flex items-center justify-between gap-3 p-3 bg-ink/95 backdrop-blur border border-gold-lt/40 text-paper rounded-sm font-fell-sc text-[10px] tracking-[0.24em] uppercase translate-y-[120%] group-hover:translate-y-0 transition-transform duration-500">
                  <span>Enquire</span>
                  <span className="w-6 h-6 rounded-full bg-gold-dk text-paper flex items-center justify-center shrink-0">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M17 7H8M17 7v9"/></svg>
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-fell text-xl text-ink-2 leading-tight group-hover:text-oxblood transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-3 mt-2">
                      {item.meta}
                    </p>
                  </div>
                  <div className="font-fell text-[17px] text-ink-2 shrink-0">
                    {item.price}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Button */}
        <div className="mt-14 text-center">
          <Link 
            href="#contact" 
            className="inline-flex items-center justify-center gap-2 h-[52px] px-7 border border-line text-ink hover:border-ink hover:bg-paper-2/55 hover:-translate-y-0.5 transition-all duration-300 font-fell-sc text-[11px] tracking-[0.28em] uppercase rounded-sm group"
          >
            Enquire about the archive
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"><path d="M7 17L17 7M17 7H8M17 7v9"/></svg>
          </Link>
        </div>
        
      </div>
    </section>
  );
}