import { site } from '@/config/site';

export function FollowUs() {
  return (
    <section className="py-20 lg:py-28 paper grain relative">
      <div className="max-w-350 mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-14 lg:mb-20">
          <p className="font-cinzel text-[10px] tracking-ultra uppercase text-gold-dk">Beyond the Catalogue</p>
          <h3 className="mt-3 font-fell text-3xl sm:text-4xl ink-bleed italic text-oxblood">
            Follow the Archive
          </h3>
          <div className="mt-6 w-full max-w-xs mx-auto h-px bg-ink-3/30"></div>
          <p className="mt-6 font-garamond italic text-ink-3 max-w-xl mx-auto">
            Customer photographs, private viewings, and early access to new arrivals.
          </p>
        </div>

        {/* Two Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">

          {/* Instagram Card */}
          <a
            href="https://instagram.com/puranopitaro"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block bg-paper paper border border-ink-3/30 p-8 lg:p-10 transition-all hover:border-oxblood"
          >
            <div className="absolute top-4 left-4 text-gold-dk text-xs">❦</div>
            <div className="absolute top-4 right-4 text-gold-dk text-xs">❦</div>

            <div className="flex flex-col items-center text-center">
              {/* Instagram Icon */}
              <svg className="w-10 h-10 text-ink-2 group-hover:text-oxblood transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="3" y="3" width="18" height="18" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
              </svg>

              <p className="mt-6 font-fell-sc text-[10px] tracking-ultra uppercase text-ink-3">
                On Instagram
              </p>
              <h4 className="mt-3 font-fell text-2xl text-ink group-hover:text-oxblood transition-colors">
                @puranopitaro
              </h4>
              <p className="mt-4 font-garamond italic text-ink-3 max-w-xs">
                Hundreds of customer photographs, unboxings, and stories from the archive.
              </p>

              <span className="mt-8 inline-flex items-center gap-3 font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-2 group-hover:text-oxblood transition-colors">
                Visit Instagram
                <span className="inline-block h-px w-8 bg-ink-2 group-hover:w-16 group-hover:bg-oxblood transition-all duration-500"></span>
              </span>
            </div>
          </a>

          {/* WhatsApp Card */}
          <a
            href={`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent('Hello Purano Pitaro! I would like to join the community and see new arrivals.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block bg-paper paper border border-ink-3/30 p-8 lg:p-10 transition-all hover:border-oxblood"
          >
            <div className="absolute top-4 left-4 text-gold-dk text-xs">❦</div>
            <div className="absolute top-4 right-4 text-gold-dk text-xs">❦</div>

            <div className="flex flex-col items-center text-center">
              {/* WhatsApp Icon */}
              <svg className="w-10 h-10 text-ink-2 group-hover:text-oxblood transition-colors" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>

              <p className="mt-6 font-fell-sc text-[10px] tracking-ultra uppercase text-ink-3">
                On WhatsApp
              </p>
              <h4 className="mt-3 font-fell text-2xl text-ink group-hover:text-oxblood transition-colors">
                Join the Community
              </h4>
              <p className="mt-4 font-garamond italic text-ink-3 max-w-xs">
                Early access to rare finds, plus video-call viewings before purchase.
              </p>

              <span className="mt-8 inline-flex items-center gap-3 font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-2 group-hover:text-oxblood transition-colors">
                Message Us
                <span className="inline-block h-px w-8 bg-ink-2 group-hover:w-16 group-hover:bg-oxblood transition-all duration-500"></span>
              </span>
            </div>
          </a>

        </div>
      </div>
    </section>
  );
}