import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllProducts } from '@/lib/products';
import { ProductGrid } from '@/components/ProductGrid';
import { categories, getCategoryName } from '@/config/categories';

// Category-specific editorial descriptions
const categoryContent: Record<string, { intro: string; history: string }> = {
  'german-silver': {
    intro: 'Hand-worked German silver from the workshops of colonial India — vessels, trays, and ceremonial pieces prized for their cool lustre and intricate engraving.',
    history: 'German silver (an alloy of copper, nickel, and zinc, despite the name) became popular in Indian metalware in the late 19th century. Our German silver pieces come from old Bombay estates and Parsi households.',
  },
  'brass': {
    intro: 'Authentic brass — from cooking pots and kalash to kamandal and khalbatta. Every piece carries a century of use in its patina.',
    history: 'Brass has been central to Indian daily life for over 3,000 years. Our pieces trace their origins to the brass-works of Moradabad, the vessel shops of Bombay, and ancestral kitchens across South India.',
  },
  'antique-pots': {
    intro: 'Rustic clay, terracotta, and copper pots that once held water, grain, and stories. Each pot shows natural signs of aging — a mark of authenticity, not damage.',
    history: 'The humble Indian pot has served as water carrier, grain measure, cooking vessel, and ritual object. These surviving pieces were often used for generations before being retired.',
  },
};

export async function generateStaticParams() {
  return categories
    .filter((c) => c.slug !== 'all')
    .map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const name = getCategoryName(category);
  if (name === 'All Items' && category !== 'all') return {};

  return {
    title: `${name} Collection | Purano Pitaro`,
    description: `Authentic ${name.toLowerCase()} antiques from the Purano Pitaro archive — hand-selected, documented, and one of one.`,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  // Check if this is a valid category
  const validCategories = categories.filter((c) => c.slug !== 'all');
  const matched = validCategories.find((c) => c.slug === category);
  if (!matched) notFound();

  const products = getAllProducts().filter((p) => p.category === category);
  const content = categoryContent[category];

  return (
    <main className="min-h-screen paper grain relative pb-0">

      {/* Hero */}
      <section className="relative pt-20 lg:pt-28 pb-16 lg:pb-20 overflow-hidden">
        <div className="relative max-w-375 mx-auto px-6 sm:px-10 lg:px-20 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-px bg-ink-3/40"></span>
            <span className="font-fell-sc text-[10px] tracking-ultra uppercase text-gold-dk">
              The Collection
            </span>
            <span className="w-12 h-px bg-ink-3/40"></span>
          </div>
          <h1 className="font-fell text-5xl sm:text-6xl lg:text-7xl ink-bleed tracking-[-0.005em]">
            {matched.name}
          </h1>
          <div className="mt-10 w-full max-w-xs mx-auto h-px bg-ink-3/30"></div>
          {content && (
            <p className="mt-8 font-garamond italic text-lg text-ink-2 leading-relaxed max-w-2xl mx-auto">
              {content.intro}
            </p>
          )}
          <p className="mt-8 font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-3">
            {products.length} item{products.length !== 1 && 's'} in the archive
          </p>
        </div>
      </section>

      {/* History Note */}
      {content && (
        <section className="relative py-16 lg:py-20 paper-deep grain border-y border-ink-3/25">
          <div className="relative max-w-350 mx-auto px-6 lg:px-20">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-3 hidden lg:flex justify-center">
                <span
                  className="font-fell-sc text-[10px] tracking-ultra uppercase text-ink-3"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  A Brief History · {matched.name}
                </span>
              </div>
              <div className="lg:col-span-9">
                <p className="dropcap font-garamond text-lg lg:text-xl text-ink-2 leading-loose">
                  {content.history}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Products */}
      <section className="relative max-w-375 mx-auto px-6 lg:px-20 py-20 lg:py-32">

        {/* Other Collections Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          {categories
            .filter((c) => c.slug !== 'all')
            .map((cat) => {
              const isActive = cat.slug === category;
              return (
                <Link
                  key={cat.slug}
                  href={`/collections/${cat.slug}`}
                  className={`font-fell-sc text-[11px] tracking-wide3 uppercase px-6 py-3 border transition-colors ${
                    isActive
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-paper text-ink-2 border-ink-3/40 hover:border-oxblood hover:text-oxblood'
                  }`}
                >
                  {cat.name}
                </Link>
              );
            })}
        </div>

        {/* Grid */}
        {products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className="text-center py-24">
            <p className="font-fell text-2xl text-ink-2 italic">
              No items in this collection yet.
            </p>
            <Link
              href="/archive"
              className="mt-8 inline-block font-fell-sc text-[10px] tracking-wide3 uppercase text-oxblood hover:underline"
            >
              Browse the Full Archive →
            </Link>
          </div>
        )}

        {/* View All Link */}
        <div className="mt-20 text-center">
          <Link
            href={`/archive?category=${category}`}
            className="group inline-flex items-center gap-4 font-fell-sc text-[11px] tracking-wide3 uppercase text-ink hover:text-oxblood transition-colors"
          >
            View All {matched.name} in the Archive
            <span className="inline-block h-px w-10 bg-ink-2 group-hover:w-20 group-hover:bg-oxblood transition-all duration-500"></span>
          </Link>
        </div>
      </section>

    </main>
  );
}