import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Our Heritage | Purano Pitaro',
  description: 'Four generations of curating authentic Indian antiques — from the brass-works of Moradabad to the blue-pottery kilns of Jaipur.',
};

const milestones = [
  {
    year: 'MCMXXIV',
    yearLabel: '1924',
    title: 'A Family Begins',
    text: 'Our great-grandfather opened a small trading post in Bombay, buying and selling brass vessels from local estates. His rule: never sell anything you wouldn\'t keep yourself.',
  },
  {
    year: 'MCMLII',
    yearLabel: '1952',
    title: 'The Archive Grows',
    text: 'After Independence, our family began travelling the subcontinent — Moradabad, Jaipur, Thanjavur, Chettinad — collecting pieces directly from artisan families.',
  },
  {
    year: 'MCMLXXXVIII',
    yearLabel: '1988',
    title: 'A Storied Reputation',
    text: 'Word spread. Antique dealers, interior designers, and collectors from around the world began seeking out our pieces for their authenticity and provenance.',
  },
  {
    year: 'MMXXVI',
    yearLabel: '2026',
    title: 'The Digital Archive',
    text: 'We now bring our catalogue online — so collectors anywhere can browse, inquire, and welcome a piece of history into their home.',
  },
];

const values = [
  {
    title: 'Provenance, Always',
    text: 'Every piece in our archive is authenticated and documented. We tell you exactly where it came from, when it was made, and who made it — or we tell you when we don\'t know.',
  },
  {
    title: 'One of One',
    text: 'We never sell duplicates. Every item in our catalogue is a singular treasure. Once it finds a home, it shall not return.',
  },
  {
    title: 'Fair to Artisans',
    text: 'We pay fair prices to the families and artisans who entrust us with their heirlooms. Their story is part of the object.',
  },
  {
    title: 'Packed with Care',
    text: 'Antiques travel fragile. Every piece is wrapped, boxed, and insured by hand — the same way we\'d want our own grandmother\'s possessions treated.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen paper grain relative pb-0">

      {/* Hero */}
      <section className="relative pt-20 lg:pt-28 pb-16 lg:pb-20 overflow-hidden">
        <div className="relative max-w-375 mx-auto px-6 sm:px-10 lg:px-20 text-center">
          <p className="font-cinzel text-[10px] tracking-ultra uppercase text-gold-dk">Est. MCMXXIV</p>
          <h1 className="mt-6 font-fell text-5xl sm:text-6xl lg:text-7xl ink-bleed tracking-[-0.005em]">
            A Century of<br/>
            <em className="italic text-oxblood">Quiet Reunions</em>
          </h1>
          <div className="mt-10 w-full max-w-xs mx-auto h-px bg-ink-3/30"></div>
          <p className="mt-8 font-garamond italic text-lg text-ink-2 leading-relaxed max-w-2xl mx-auto">
            Purano Pitaro — "the ancestors of old" — has spent four generations matching authentic Indian antiques with the homes they were always meant to hold.
          </p>
        </div>
      </section>

      {/* Opening Statement */}
      <section className="relative py-16 lg:py-24 paper-deep grain border-y border-ink-3/25">
        <div className="relative max-w-350 mx-auto px-6 lg:px-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <p className="font-garamond italic text-2xl lg:text-4xl text-ink-2 leading-[1.35]">
                <span className="font-cinzel text-gold-dk text-5xl lg:text-7xl not-italic leading-none align-top mr-2">"</span>
                We do not sell antiques. We broker quiet reunions — between objects and the homes that were always meant to hold them.
                <span className="font-cinzel text-gold-dk text-5xl lg:text-7xl not-italic leading-none align-bottom ml-2">"</span>
              </p>
              <div className="mt-10 flex items-center gap-4">
                <span className="w-14 h-px bg-ink-3/60"></span>
                <span className="font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-3">
                  The Family Motto
                </span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="plate">
                <div className="engraved aspect-4/5 bg-ink-2 relative">
                  <Image
                    src="https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-08-19at7.53.02AM.jpg?v=1787226614"
                    alt="Antique brass mortar and pestle"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="mt-3 text-center font-garamond italic text-sm text-ink-3">
                <span className="font-fell-sc not-italic text-[10px] tracking-wide3 uppercase">Pl. I.</span> &nbsp; Mortar &amp; pestle, working brass, ca. 1960
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-20 lg:py-32 paper grain">
        <div className="relative max-w-350 mx-auto px-6 lg:px-20">

          <div className="text-center mb-16 lg:mb-24">
            <p className="font-cinzel text-[10px] tracking-ultra uppercase text-gold-dk">A Family Chronicle</p>
            <h2 className="mt-4 font-fell text-3xl sm:text-4xl ink-bleed">
              Four Generations, <em className="italic text-oxblood">One Archive</em>
            </h2>
            <div className="mt-6 w-full max-w-xs mx-auto h-px bg-ink-3/30"></div>
          </div>

          <div className="relative">
            {/* Vertical line on desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-ink-3/25"></div>

            <div className="space-y-16 lg:space-y-24">
              {milestones.map((m, i) => (
                <div
                  key={m.year}
                  className={`relative grid md:grid-cols-2 gap-6 md:gap-16 items-center ${
                    i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  {/* Year marker */}
                  <div className={`text-center md:text-right ${i % 2 === 1 ? 'md:text-left' : ''}`}>
                    <div className="inline-block">
                      <p className="font-cinzel text-[10px] tracking-ultra uppercase text-gold-dk">
                        {m.yearLabel}
                      </p>
                      <p className="mt-2 font-fell text-5xl lg:text-7xl ink-bleed">
                        {m.year}
                      </p>
                    </div>
                  </div>

                  {/* Dot on line */}
                  <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-oxblood"></div>

                  {/* Content */}
                  <div className="text-center md:text-left">
                    <h3 className="font-fell text-2xl lg:text-3xl text-ink">
                      {m.title}
                    </h3>
                    <p className="mt-4 font-garamond text-base lg:text-lg italic text-ink-2 leading-relaxed max-w-lg mx-auto md:mx-0">
                      {m.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-20 lg:py-32 bg-ink grain text-paper overflow-hidden">
        <div className="absolute inset-4 lg:inset-8 border border-gold-lt/30 pointer-events-none"></div>
        <div className="absolute inset-4.5 lg:inset-9 border border-gold-lt/15 pointer-events-none"></div>

        <span className="absolute top-6 lg:top-10 left-6 lg:left-10 text-gold-lt text-base lg:text-xl z-10">❦</span>
        <span className="absolute top-6 lg:top-10 right-6 lg:right-10 text-gold-lt text-base lg:text-xl z-10">❦</span>
        <span className="absolute bottom-6 lg:bottom-10 left-6 lg:left-10 text-gold-lt text-base lg:text-xl z-10">❦</span>
        <span className="absolute bottom-6 lg:bottom-10 right-6 lg:right-10 text-gold-lt text-base lg:text-xl z-10">❦</span>

        <div className="relative max-w-375 mx-auto px-8 sm:px-12 lg:px-24">

          <div className="text-center mb-16 lg:mb-20">
            <p className="font-cinzel text-[10px] tracking-ultra uppercase text-gold-lt">What We Promise</p>
            <h2 className="mt-4 font-fell text-3xl sm:text-4xl text-gold-lt">
              The Purano <em className="italic">Standard</em>
            </h2>
            <div className="mt-6 w-full max-w-xs mx-auto h-px bg-gold-lt/40"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
            {values.map((v, i) => (
              <div key={v.title} className="relative">
                <div className="flex items-start gap-4">
                  <span className="font-cinzel text-[11px] tracking-ultra uppercase text-gold-lt/70 pt-1">
                    0{i + 1}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-fell text-2xl text-paper">{v.title}</h3>
                    <p className="mt-3 font-garamond text-base italic text-paper/70 leading-relaxed">
                      {v.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Closing signature */}
          <div className="mt-20 lg:mt-24 pt-16 border-t border-gold-lt/25 text-center">
            <p className="font-hand text-4xl lg:text-5xl text-gold-lt">
              — The Purano Family
            </p>
            <p className="mt-4 font-fell-sc text-[10px] tracking-ultra uppercase text-gold-lt/60">
              Bombay · Since MCMXXIV
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 paper grain relative">
        <div className="max-w-300 mx-auto px-6 lg:px-12 text-center">
          <p className="font-cinzel text-[10px] tracking-ultra uppercase text-gold-dk">Begin the Search</p>
          <h2 className="mt-4 font-fell text-3xl sm:text-4xl ink-bleed">
            Ready to Welcome a <em className="italic text-oxblood">Treasure</em>?
          </h2>
          <div className="mt-8 w-full max-w-xs mx-auto h-px bg-ink-3/30"></div>
          <p className="mt-8 font-garamond italic text-lg text-ink-2 max-w-xl mx-auto leading-relaxed">
            Browse the archive, or write to us if you're looking for something specific. We may have it — or we may know where to find it.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/archive"
              className="group inline-flex items-center gap-4 font-fell-sc text-[11px] tracking-wide3 uppercase text-ink hover:text-oxblood transition-colors"
            >
              Browse the Archive
              <span className="inline-block h-px w-10 bg-ink-2 group-hover:w-20 group-hover:bg-oxblood transition-all duration-500"></span>
            </Link>
            <span className="text-gold-dk text-[10px]">✻</span>
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-4 font-fell-sc text-[11px] tracking-wide3 uppercase text-ink hover:text-oxblood transition-colors"
            >
              Write to Us
              <span className="inline-block h-px w-10 bg-ink-2 group-hover:w-20 group-hover:bg-oxblood transition-all duration-500"></span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}