'use client';

import { useState } from 'react';
import { getAllProducts } from '@/lib/products';
import { TrustStrip } from '@/components/TrustStrip';
import { Prospectus } from '@/components/Prospectus';
import { Heritage } from '@/components/Heritage';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { FollowUs } from '@/components/FollowUs';
import { Contact } from '@/components/Contact';
import { SelectedAntiques } from '@/components/SelectedAntiques';
import { Process } from '@/components/Process';
import { Collection } from '@/components/Collection';

// Import your new Hero component
import { Hero } from '@/components/Hero';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allProducts = getAllProducts();

  let filteredProducts =
    activeCategory === 'all'
      ? allProducts
      : allProducts.filter((p) => p.category === activeCategory);

  if (searchQuery) {
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery) ||
        p.shortDescription.toLowerCase().includes(searchQuery) ||
        p.id.toLowerCase().includes(searchQuery) ||
        p.category.toLowerCase().includes(searchQuery)
    );
  }

  return (
    <main className="min-h-screen paper relative pb-0">
      
      {/* 1. HERO */}
      <Hero />

      {/* 2. TRUST STRIP */}
      <TrustStrip />

      {/* 3. PROSPECTUS */}
      <Prospectus />

      {/* 4. CATALOGUE */}
      <SelectedAntiques />

      {/* 5. HERITAGE */}
      <Heritage />

      <Collection />

      <Process />

      {/* 6. TESTIMONIALS */}
      <Testimonials />

      {/* 7. FAQ */}
      <FAQ />

      {/* 8. FOLLOW US */}
      <FollowUs />

      {/* 9. CONTACT */}
      <Contact />

    </main>
  );
}