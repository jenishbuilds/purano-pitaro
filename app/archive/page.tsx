'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getAllProducts } from '@/lib/products';
import { ProductGrid } from '@/components/ProductGrid';
import { categories } from '@/config/categories';
import { Pagination } from '@/components/Pagination';

const ITEMS_PER_PAGE = 12;

function ArchiveContent() {
  const searchParams = useSearchParams();
  const page = searchParams.get('page');
  const category = searchParams.get('category');
  const q = searchParams.get('q');

  const currentPage = Math.max(1, parseInt(page || '1', 10) || 1);
  const activeCategory = category || 'all';
  const searchQuery = q?.toLowerCase() || '';

  const allProducts = getAllProducts();

  // Filter by category
  let filteredProducts = activeCategory === 'all'
    ? allProducts
    : allProducts.filter((p) => p.category === activeCategory);

  // Filter by search
  if (searchQuery) {
    filteredProducts = filteredProducts.filter((p) =>
      p.name.toLowerCase().includes(searchQuery) ||
      p.shortDescription.toLowerCase().includes(searchQuery) ||
      p.id.toLowerCase().includes(searchQuery) ||
      p.category.toLowerCase().includes(searchQuery)
    );
  }

  // Paginate
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Build base params to preserve category + search on pagination
  const baseParams: Record<string, string> = {};
  if (activeCategory !== 'all') baseParams.category = activeCategory;
  if (q) baseParams.q = q;

  return (
    <section className="relative max-w-375 mx-auto px-6 lg:px-20">
      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.slug;
          const params = new URLSearchParams();
          if (cat.slug !== 'all') params.set('category', cat.slug);
          if (q) params.set('q', q);
          const qs = params.toString();
          return (
            <Link
              key={cat.slug}
              href={qs ? `/archive?${qs}` : '/archive'}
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

      {/* Count */}
      <p className="text-center font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-3 mb-12">
        {searchQuery
          ? `Showing ${filteredProducts.length} result${filteredProducts.length !== 1 ? 's' : ''} for "${q}" — Page ${safePage} of ${totalPages}`
          : `Showing ${filteredProducts.length} item${filteredProducts.length !== 1 ? 's' : ''} — Page ${safePage} of ${totalPages}`}
      </p>

      {/* Grid or Empty State */}
      {paginatedProducts.length > 0 ? (
        <ProductGrid products={paginatedProducts} />
      ) : (
        <div className="text-center py-24">
          <p className="font-fell text-2xl text-ink-2 italic">No items found in this category.</p>
          <Link
            href="/archive"
            className="mt-8 inline-block font-fell-sc text-[10px] tracking-wide3 uppercase text-oxblood hover:underline"
          >
            View all items →
          </Link>
        </div>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={safePage}
        totalPages={totalPages}
        baseParams={baseParams}
      />
    </section>
  );
}

export default function ArchivePage() {
  return (
    <main className="min-h-screen paper grain relative pb-20">
      {/* Header */}
      <section className="relative pt-16 lg:pt-24 pb-12 overflow-hidden">
        <div className="relative max-w-375 mx-auto px-6 sm:px-10 lg:px-20 text-center">
          <p className="font-cinzel text-[10px] tracking-ultra uppercase text-gold-dk">The Complete Archive</p>
          <h2 className="mt-6 font-fell text-4xl sm:text-5xl lg:text-6xl ink-bleed">
            The Full <em className="italic text-oxblood">Catalogue</em>
          </h2>
          <div className="mt-8 w-full max-w-xs mx-auto h-px bg-ink-3/30"></div>
          <p className="mt-6 font-garamond italic text-ink-3 max-w-2xl mx-auto">
            Every piece in our archive, catalogued and documented with provenance.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="text-center py-20 font-fell italic text-ink-3">Loading archive...</div>}>
        <ArchiveContent />
      </Suspense>
    </main>
  );
}
