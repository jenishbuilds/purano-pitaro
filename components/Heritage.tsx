'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// Animated Counter Component
function Counter({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) setHasStarted(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;
    let startTimestamp: number | null = null;
    const duration = 1600;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [hasStarted, target]);

  return (
    <div
      className="stat py-8 md:py-0 md:px-8 border-t md:border-t-0 md:border-l first:border-t-0 first:border-l-0 first:pl-0"
      style={{ borderColor: 'rgba(184,147,69,.28)' }}
      ref={ref}
    >
      <div className="font-cinzel text-[clamp(2.2rem,4.6vw,4rem)] leading-none tracking-[0.02em] gilt drop-shadow-[0_1px_0_rgba(0,0,0,0.4)]">
        {count.toLocaleString()}
      </div>
      <div
        className="font-fell-sc text-[10px] tracking-wide3 uppercase mt-4"
        style={{ color: 'rgba(232,220,192,.5)' }}
      >
        {label}
      </div>
    </div>
  );
}

export function Heritage() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Trigger animations when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="py-20 md:py-32 binding grain text-paper relative"
      style={{
        backgroundColor: '#231E14',
        backgroundImage: `
          radial-gradient(circle at 15% 20%, rgba(184,147,69,.10) 0%, transparent 40%),
          radial-gradient(circle at 85% 80%, rgba(184,147,69,.07) 0%, transparent 40%),
          repeating-linear-gradient(60deg, rgba(255,255,255,.012) 0 2px, transparent 2px 4px),
          repeating-linear-gradient(-60deg, rgba(0,0,0,.06) 0 2px, transparent 2px 4px)
        `,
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
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Image Side (Sticky) */}
          <div
            className={`lg:col-span-5 transition-all duration-1000 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            {/* Sticky wrapper for desktop */}
            <div className="relative lg:sticky lg:top-[110px]">
              <div
                className="relative aspect-[4/5] overflow-hidden shadow-[0_0_0_1px_rgba(184,147,69,.4),inset_0_0_0_1px_rgba(184,147,69,.18),0_28px_60px_-32px_rgba(0,0,0,0.85)] group"
                style={{ backgroundColor: '#1E1B14' }}
              >
                <Image
                  src="https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-08-19at7.53.02AM.jpg?v=1787226614"
                  alt="Antique brass mortar and pestle"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover sepia-[.3] saturate-[.72] contrast-[1.06] brightness-[.86] hue-rotate-[-8deg] transition-transform duration-[1.6s] ease-out scale-[1.14] group-hover:scale-100"
                />
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.55)_100%)]"></div>
              </div>

              <p className="mt-4 text-center italic" style={{ color: 'rgba(232,220,192,.6)' }}>
                <span
                  className="font-fell-sc not-italic text-[10px] tracking-wide3 uppercase"
                  style={{ color: 'rgba(232,220,192,.45)' }}
                >
                  Pl. X.
                </span>
                &nbsp; Mortar &amp; pestle, working brass
              </p>
            </div>
          </div>

          {/* Text Side */}
          <div className="lg:col-span-7 lg:pt-6">
            <div
              className={`font-cinzel text-[11px] tracking-ultra uppercase mb-4 transition-all duration-1000 delay-100 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ color: '#B89345' }}
            >
              Section the Second · Our Story
            </div>

            <h2
              className={`font-fell text-3xl sm:text-4xl lg:text-[clamp(1.85rem,5vw,4rem)] mb-8 leading-[1.06] gilt transition-all duration-1000 delay-200 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Four generations, one <em className="italic" style={{ color: '#C9A55A' }}>obsession</em>
            </h2>

            <div className="space-y-6 max-w-2xl">
              <p
                className={`font-garamond text-base sm:text-lg leading-relaxed transition-all duration-1000 delay-300 ease-out ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ color: 'rgba(232,220,192,.62)' }}
              >
                Purano Pitaro — <em>&ldquo;the ancestors of old&rdquo;</em> — began in MCMXXIV as one family's
                reverence for objects that carry memory. We travel the subcontinent, from the brass-works of
                Moradabad to the kilns of Jaipur, seeking pieces whose grain, patina and weight tell a story.
              </p>
              <p
                className={`font-garamond text-base sm:text-lg leading-relaxed transition-all duration-1000 delay-[400ms] ease-out ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ color: 'rgba(232,220,192,.62)' }}
              >
                Every piece in our archive is authenticated, documented and offered as a singular treasure. When
                it finds its home, it does not return.
              </p>
            </div>

            <blockquote
              className={`mt-12 md:mt-16 max-w-2xl transition-all duration-1000 delay-500 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <p
                className="font-garamond italic text-[clamp(1.3rem,2.7vw,2.15rem)] leading-[1.35]"
                style={{ color: 'rgba(232,220,192,.72)' }}
              >
                &ldquo;We do not sell antiques. We broker quiet reunions &mdash; between objects and the homes
                that were always meant to hold them.&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-3">
                <span className="w-8 h-px" style={{ backgroundColor: 'rgba(184,147,69,.5)' }}></span>
                <span
                  className="font-fell-sc text-[10px] tracking-wide3 uppercase"
                  style={{ color: 'rgba(232,220,192,.45)' }}
                >
                  The Purano Family
                </span>
              </footer>
            </blockquote>

            {/* Animated Counters */}
            <div
              className={`mt-14 grid sm:grid-cols-3 gap-y-8 transition-all duration-1000 delay-700 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <Counter target={100} label="Years of curating" />
              <Counter target={1200} label="Heirlooms placed" />
              <Counter target={2000} label="Collectors worldwide" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
