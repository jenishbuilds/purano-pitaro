import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/products';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative">
      <Link href={`/products/${product.slug}`}>
        <div className="plate">
          <div className="engraved aspect-4/5 bg-ink-2 relative">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="mt-4 text-center">
          <p className="font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-3">
            Lot {product.id}
          </p>
          <h3 className="mt-1 font-fell text-xl text-ink group-hover:text-oxblood transition-colors">
            {product.name}
          </h3>
          <p className="mt-1 font-garamond italic text-sm text-ink-3">
            {product.price ? `₹${product.price.toLocaleString('en-IN')}` : 'Price on request'}
          </p>
        </div>
      </Link>
    </article>
  );
}