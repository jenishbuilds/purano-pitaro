'use client';

import { useState, useEffect, useRef } from 'react';

const testimonials = [
  {
    quote: "This table is even more beautiful in person than in the photos. The carved apron detailing and the spiral-twist legs are stunning — you can tell it's genuinely handcrafted, not machine-made.",
    name: "Priya",
    location: "Bengaluru"
  },
  {
    quote: "Ordered the brass cooking pots and the little spice box set, and they're exactly like the ones my grandmother used to have. Packaging was careful too. Feels like a piece of home.",
    name: "Lakshmi",
    location: "Hubballi"
  },
  {
    quote: "The carved floor lamp and the matching side table have completely transformed my reading corner. Both pieces feel beautifully handcrafted and have the charm of furniture that's meant to be cherished for years.",
    name: "Devika Iyer",
    location: "Coimbatore"
  },
  {
    quote: "We placed this console table in our entrance foyer with a pair of brass lamps, and it has completely transformed the space. Everyone who visits pauses to admire this corner.",
    name: "S. Raghavan",
    location: "Thanjavur"
  },
  {
    quote: "I was looking for chairs that would complement my solid wood office desk without feeling overly modern, and these were exactly what I had in mind. The cane seats are surprisingly comfortable.",
    name: "Rohan",
    location: "Bengaluru"
  },
  {
    quote: "I wanted authentic brass diyas for our ancestral home in Chettinad, and Purano Pitaro had exactly what I was looking for. The craftsmanship is exceptional.",
    name: "Eleanor Hughes",
    location: "Bath, England"
  }
];

function toRoman(num: number): string {
  const map: [number, string][] = [
    [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']
  ];
  let result = '';
  for (const [value, symbol] of map) {
    while (num >= value) {
      result += symbol;
      num -= value;
    }
  }
  return result || 'i';
}

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [slidesPerView, setSlidesPerView] = useState(1);
  const touchStartX = useRef(0);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) setSlidesPerView(1);
      else setSlidesPerView(2);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - slidesPerView);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, maxIndex]);

  useEffect(() => {
    if (currentIndex > maxIndex) setCurrentIndex(maxIndex);
  }, [maxIndex, currentIndex]);

  const handleNext = () => setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  const handlePrev = () => setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) < 50) return;
    if (diff > 0) handleNext();
    else handlePrev();
  };

  return (
    <section id="journal" className="py-20 lg:py-32 paper-deep grain relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-12 lg:mb-20">
          <p className="font-cinzel text-[10px] tracking-ultra uppercase text-gold-dk">Section the Fourth</p>
          <h3 className="mt-3 font-fell text-3xl sm:text-4xl italic ink-bleed text-oxblood">
            Correspondence Received
          </h3>
          <div className="mt-5 w-full max-w-xs mx-auto h-px bg-ink-3/30"></div>
          <p className="mt-6 font-garamond italic text-ink-3 max-w-xl mx-auto text-sm sm:text-base">
            Letters and notes from collectors who have welcomed our treasures into their homes.
          </p>
        </div>

        {/* Slider */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Track */}
          <div className="overflow-hidden">
            <div
              className="flex flex-nowrap transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `translateX(-${currentIndex * (100 / slidesPerView)}%)` }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 px-2 lg:px-3"
                  style={{ width: `${100 / slidesPerView}%` }}
                >
                  <div className="bg-paper paper p-6 lg:p-8 h-full border border-ink-3/20 relative">
                    <div className="absolute top-3 left-4 font-cinzel text-gold-dk text-4xl leading-none opacity-30 select-none">
                      &ldquo;
                    </div>
                    <p className="font-garamond text-[15px] lg:text-lg italic text-ink-2 leading-relaxed relative z-10 pt-5 font-medium">
                      {t.quote}
                    </p>
                    <div className="mt-6 flex items-center gap-3">
                      <span className="w-8 h-px bg-oxblood/60"></span>
                      <div>
                        <p className="font-hand text-2xl lg:text-3xl text-ink leading-tight">{t.name}</p>
                        <p className="font-fell-sc text-[9px] lg:text-[10px] tracking-wide3 uppercase text-ink-3">
                          {t.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prev / Next Buttons — placed BELOW the slider on mobile, on sides on desktop */}
          <div className="mt-8 flex items-center justify-center gap-4 lg:hidden">
            <button
              onClick={handlePrev}
              suppressHydrationWarning
              className="w-10 h-10 rounded-full border border-ink-3/40 bg-paper/90 flex items-center justify-center text-ink-3 hover:border-oxblood hover:text-oxblood transition-colors"
              aria-label="Previous testimonial"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.4" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              suppressHydrationWarning
              className="w-10 h-10 rounded-full border border-ink-3/40 bg-paper/90 flex items-center justify-center text-ink-3 hover:border-oxblood hover:text-oxblood transition-colors"
              aria-label="Next testimonial"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.4" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Desktop-only side arrows */}
          <button
            onClick={handlePrev}
            suppressHydrationWarning
            className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -left-5 z-20 w-10 h-10 rounded-full border border-ink-3/40 bg-paper/90 backdrop-blur items-center justify-center text-ink-3 hover:border-oxblood hover:text-oxblood transition-colors"
            aria-label="Previous testimonial"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.4" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            suppressHydrationWarning
            className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -right-5 z-20 w-10 h-10 rounded-full border border-ink-3/40 bg-paper/90 backdrop-blur items-center justify-center text-ink-3 hover:border-oxblood hover:text-oxblood transition-colors"
            aria-label="Next testimonial"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.4" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots */}
          <div className="mt-8 lg:mt-10 flex items-center justify-center gap-3">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                suppressHydrationWarning
                aria-label={`Go to testimonial ${i + 1}`}
                className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                  currentIndex === i
                    ? 'bg-oxblood border-oxblood scale-125'
                    : 'bg-transparent border-ink-3/50 hover:border-oxblood'
                }`}
              />
            ))}
          </div>

          {/* Folio Counter */}
          <div className="mt-6 text-center">
            <p className="font-fell-sc text-[10px] tracking-ultra uppercase text-ink-3">
              Folio <span className="text-oxblood">{toRoman(currentIndex + 1)}</span> of{' '}
              <span>{toRoman(maxIndex + 1)}</span>
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}