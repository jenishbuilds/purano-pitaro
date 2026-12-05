import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen paper grain relative flex items-center justify-center px-6 py-20">

      {/* Decorative corner borders */}
      <div className="absolute inset-6 sm:inset-10 lg:inset-16 border border-ink-3/25 pointer-events-none"></div>
      <div className="absolute inset-7 sm:inset-13 lg:inset-20 border border-ink-3/12 pointer-events-none"></div>

      {/* Corner fleurons */}
      <span className="absolute top-8 lg:top-20 left-8 lg:left-20 text-gold-dk text-base lg:text-xl z-10">❦</span>
      <span className="absolute top-8 lg:top-20 right-8 lg:right-20 text-gold-dk text-base lg:text-xl z-10">❦</span>
      <span className="absolute bottom-8 lg:bottom-20 left-8 lg:left-20 text-gold-dk text-base lg:text-xl z-10">❦</span>
      <span className="absolute bottom-8 lg:bottom-20 right-8 lg:right-20 text-gold-dk text-base lg:text-xl z-10">❦</span>

      <div className="relative max-w-2xl mx-auto text-center">

        {/* Small header */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <span className="w-12 h-px bg-ink-3/40"></span>
          <span className="font-fell-sc text-[10px] tracking-ultra uppercase text-gold-dk">
            A Missing Page
          </span>
          <span className="w-12 h-px bg-ink-3/40"></span>
        </div>

        {/* Big 404 in antique style */}
        <p className="font-cinzel text-[140px] sm:text-[180px] lg:text-[220px] leading-none text-ink/15 select-none tracking-tight">
          CDIV
        </p>

        {/* Headline */}
        <h1 className="mt-6 font-fell text-4xl sm:text-5xl lg:text-6xl ink-bleed">
          This page has<br/>
          <em className="italic text-oxblood">slipped away</em>
        </h1>

        {/* Divider */}
        <div className="mt-10 w-full max-w-xs mx-auto h-px bg-ink-3/30"></div>

        {/* Description */}
        <p className="mt-8 font-garamond italic text-lg text-ink-2 leading-relaxed max-w-lg mx-auto">
          Like many of the treasures in our archive, this page has found a new home — or perhaps it was never here at all.
        </p>

        {/* Missing item plate */}
        <div className="mt-12 mx-auto max-w-sm">
          <div className="plate">
            <div className="aspect-4/3 bg-paper-2 paper flex items-center justify-center">
              <div className="text-center px-6">
                <p className="font-fell text-6xl text-ink/25">?</p>
                <p className="mt-3 font-fell-sc text-[10px] tracking-ultra uppercase text-ink-3">
                  Item Not Found
                </p>
                <p className="mt-2 font-garamond italic text-xs text-ink-3/70">
                  Folio missing from the archive
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link
            href="/"
            className="group inline-flex items-center gap-4 font-fell-sc text-[11px] tracking-wide3 uppercase text-ink hover:text-oxblood transition-colors"
          >
            Return to the Catalogue
            <span className="inline-block h-px w-10 bg-ink-2 group-hover:w-20 group-hover:bg-oxblood transition-all duration-500"></span>
          </Link>
          <span className="text-gold-dk text-[10px]">✻</span>
          <Link
            href="/archive"
            className="group inline-flex items-center gap-4 font-fell-sc text-[11px] tracking-wide3 uppercase text-ink hover:text-oxblood transition-colors"
          >
            Browse the Archive
            <span className="inline-block h-px w-10 bg-ink-2 group-hover:w-20 group-hover:bg-oxblood transition-all duration-500"></span>
          </Link>
        </div>

        {/* Colophon note */}
        <p className="mt-16 font-fell-sc text-[9px] tracking-ultra uppercase text-ink-3/60">
          Error CDIV · Purano Pitaro
        </p>
      </div>
    </main>
  );
}