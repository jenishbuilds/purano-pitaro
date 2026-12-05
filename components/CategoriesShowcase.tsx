import Image from 'next/image';
import Link from 'next/link';
import { getAllProducts } from '@/lib/products';
import { categories } from '@/config/categories';

// Curated image per category (using Shopify URLs already whitelisted)
const categoryImages: Record<string, string> = {
  'german-silver':
    'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-09-11at11.18.20AM.jpg?v=1789133524',
  'brass':
    'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/WhatsAppImage2026-06-29at9.10.24AM.jpg?v=1782709344',
  'antique-pots':
    'https://cdn.shopify.com/s/files/1/0873/4949/4077/files/87C69A32-4EB0-4321-8D06-CF2B0A20FFB7.png?v=1775736900',
};

export function CategoriesShowcase() {
  const products = getAllProducts();
  const visibleCategories = categories.filter((c) => c.slug !== 'all');

  return (
    <section className="relative py-20 lg:py-28 paper grain">
      <div className="relative max-w-375 mx-auto px-6 lg:px-20">

        {/* Header */}
        <div className="text-center mb-14 lg:mb-20">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="w-10 h-px bg-ink-3/40"></span>
            <span className="font-fell-sc text-[10px] tracking-ultra uppercase text-gold-dk">
              Browse by Kind
            </span>
            <span className="w-10 h-px bg-ink-3/40"></span>
          </div>
          <h2 className="font-fell text-3xl sm:text-4xl lg:text-5xl ink-bleed">
            Our <em className="italic text-oxblood">Collections</em>
          </h2>
          <div className="mt-6 w-full max-w-xs mx-auto h-px bg-ink-3/30"></div>
          <p className="mt-6 font-garamond italic text-ink-3 max-w-xl mx-auto">
            Three families of antiques, each with its own history.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {visibleCategories.map((cat, idx) => {
            const count = products.filter((p) => p.category === cat.slug).length;
            const image = categoryImages[cat.slug] || products[0]?.images[0];

            return (
              <Link
                key={cat.slug}
                href={`/collections/${cat.slug}`}
                className="group block"
              >
                <div className="plate">
                  <div className="engraved aspect-4/5 bg-ink-2 relative">
                    {image && (
                      <Image
                        src={image}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    )}
                  </div>
                </div>

                <div className="mt-5 text-center">
                  <p className="font-fell-sc text-[10px] tracking-ultra uppercase text-gold-dk">
                    Collection {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-2 font-fell text-2xl lg:text-3xl text-ink group-hover:text-oxblood transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-2 font-garamond italic text-sm text-ink-3">
                    {count} item{count !== 1 && 's'} in the archive
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <span className="w-6 h-px bg-ink-3/60"></span>
                    <span className="font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-2 group-hover:text-oxblood transition-colors">
                      Enter Collection
                    </span>
                    <span className="w-6 h-px bg-ink-3/60"></span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}