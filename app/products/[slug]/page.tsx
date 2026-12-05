import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductGallery } from '@/components/ProductGallery';
import { WhatsAppInquiryButton } from '@/components/WhatsAppInquiryButton';
import { ProductGrid } from '@/components/ProductGrid';
import { getProductBySlug, getAllSlugs, getRelatedProducts } from '@/lib/products';

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <div className="min-h-screen paper grain py-12 lg:py-20">
      <div className="mx-auto max-w-350 px-6 lg:px-12">
        
        {/* Breadcrumb */}
        <div className="mb-12 text-center">
          <Link href="/" className="font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-3 hover:text-oxblood transition-colors">
            ← Return to the Catalogue
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          
          {/* Left Side: Image Gallery */}
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} alt={product.name} />
          </div>

          {/* Right Side: Product Info */}
          <div className="lg:col-span-5 lg:pt-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="rule-thin w-10"></span>
              <span className="font-cinzel text-[10px] tracking-ultra uppercase text-oxblood">Lot {product.id}</span>
            </div>
            
            <h1 className="font-fell text-4xl lg:text-5xl ink-bleed leading-tight">
              {product.name}
            </h1>

            <div className="mt-6 flex items-center gap-3 text-ink-3">
              <span className="text-[10px]">✻</span>
              <span className="font-fell-sc text-[10px] tracking-wide3 uppercase">
                {product.category.replace('-', ' ')} · {product.specs[0]?.value || 'Antique'}
              </span>
              <span className="rule-thin flex-1"></span>
            </div>

            <p className="mt-8 font-garamond italic text-ink-2 leading-relaxed text-lg">
              {product.shortDescription}
            </p>

            {/* Specs Table */}
            {product.specs && product.specs.length > 0 && (
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ink-3/25 pt-6">
                {product.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="font-fell-sc text-[9px] tracking-wide3 uppercase text-ink-3">{spec.label}</dt>
                    <dd className="mt-1 font-garamond text-ink-2">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Price & WhatsApp Button */}
            <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8 border-t border-ink-3/25 pt-8">
              <div>
                <p className="font-fell-sc text-[9px] tracking-wide3 uppercase text-ink-3">Estimate</p>
                <p className="font-fell text-3xl ink-bleed mt-1">
                  {product.price ? `₹${product.price.toLocaleString('en-IN')}` : 'Price on request'}
                </p>
              </div>
              <WhatsAppInquiryButton product={product} />
            </div>

            {/* Full Description */}
            <div className="mt-12 border-t border-ink-3/25 pt-8">
              <h2 className="font-fell text-xl text-ink">Details</h2>
              <p className="mt-4 font-garamond text-base text-ink-2 leading-loose whitespace-pre-line dropcap">
                {product.description}
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-32 pt-20 border-t border-ink-3/25">
            <div className="text-center mb-14">
              <p className="font-cinzel text-[10px] tracking-ultra uppercase text-gold-dk">From the Same Archive</p>
              <h2 className="mt-4 font-fell text-3xl sm:text-4xl ink-bleed">
                You May Also <em className="italic text-oxblood">Cherish</em>
              </h2>
              <div className="mt-6 w-full max-w-xs mx-auto h-px bg-ink-3/30"></div>
            </div>
            <ProductGrid products={relatedProducts} />
          </section>
        )}

      </div>
    </div>
  );
}