import Image from 'next/image';
import Link from 'next/link';
import { getAllProducts } from '@/lib/products';
import { WhatsAppInquiryButton } from './WhatsAppInquiryButton';

export function FeaturedPiece() {
  const products = getAllProducts();
  // Pick the first product as the featured piece.
  // Later you can add a "featured: true" flag to any product in products.json
  const featured = products[0];
  if (!featured) return null;

  return (
    <section className="relative py-20 lg:py-28 paper grain overflow-hidden border-y border-ink-3/25">
      <div className="absolute inset-3 sm:inset-4 lg:inset-6 border border-ink-3/20 pointer-events-none"></div>

      <div className="relative max-w-375 mx-auto px-6 sm:px-10 lg:px-20">

        {/* Header */}
        <div className="text-center mb-14 lg:mb-20">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="w-10 h-px bg-ink-3/40"></span>
            <span className="font-fell-sc text-[10px] tracking-ultra uppercase text-gold-dk">
              This Month's Piece
            </span>
            <span className="w-10 h-px bg-ink-3/40"></span>
          </div>
          <h2 className="font-fell text-3xl sm:text-4xl lg:text-5xl ink-bleed">
            The Featured <em className="italic text-oxblood">Treasure</em>
          </h2>
          <p className="mt-5 font-garamond italic text-ink-3 max-w-xl mx-auto">
            One piece, shown in detail — because each treasure deserves to be seen.
          </p>
        </div>

        {/* Featured Content */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* Image */}
          <div className="lg:col-span-6">
            <Link href={`/products/${featured.slug}`} className="block">
              <div className="relative">
                <div className="plate">
                  <div className="engraved aspect-4/5 bg-ink-2 relative">
                    <Image
                      src={featured.images[0]}
                      alt={featured.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                {/* Corner badge */}
                <div className="absolute -top-4 -left-4 bg-oxblood text-paper w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-lg rotate-[-8deg]">
                  <span className="font-fell-sc text-[8px] tracking-wide3 uppercase">Featured</span>
                  <span className="font-fell text-lg leading-none mt-1">✻</span>
                </div>
              </div>
            </Link>
          </div>

          {/* Details */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="flex items-center gap-4 mb-4">
              <span className="rule-thin w-10"></span>
              <span className="font-cinzel text-[10px] tracking-ultra uppercase text-oxblood">
                Lot {featured.id}
              </span>
            </div>

            <h3 className="font-fell text-3xl sm:text-4xl lg:text-5xl ink-bleed leading-tight">
              {featured.name}
            </h3>

            <div className="mt-5 flex items-center gap-3 text-ink-3">
              <span className="text-[10px]">✻</span>
              <span className="font-fell-sc text-[10px] tracking-wide3 uppercase">
                {featured.category.replace('-', ' ')}
              </span>
              <span className="rule-thin flex-1"></span>
            </div>

            <p className="mt-8 font-garamond italic text-lg text-ink-2 leading-relaxed">
              {featured.shortDescription}
            </p>

            {/* Specs */}
            {featured.specs && featured.specs.length > 0 && (
              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-ink-3/25 pt-6">
                {featured.specs.slice(0, 4).map((spec) => (
                  <div key={spec.label}>
                    <dt className="font-fell-sc text-[9px] tracking-wide3 uppercase text-ink-3">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 font-garamond text-ink-2">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Price + Actions */}
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-ink-3/25 pt-8">
              <div>
                <p className="font-fell-sc text-[9px] tracking-wide3 uppercase text-ink-3">Estimate</p>
                <p className="font-fell text-3xl ink-bleed mt-1">
                  {featured.price ? `₹${featured.price.toLocaleString('en-IN')}` : 'Price on request'}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Link
                  href={`/products/${featured.slug}`}
                  className="group inline-flex items-center gap-3 font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-2 hover:text-oxblood transition-colors"
                >
                  View Details
                  <span className="inline-block h-px w-8 bg-ink-2 group-hover:w-16 group-hover:bg-oxblood transition-all duration-500"></span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}