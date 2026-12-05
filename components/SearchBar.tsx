'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function SearchBarContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    
    if (query.trim()) {
      params.set('q', query.trim());
    } else {
      params.delete('q');
    }
    
    router.push(`/?${params.toString()}`);
  };

  const clearSearch = () => {
    setQuery('');
    const params = new URLSearchParams(searchParams.toString());
    params.delete('q');
    router.push(`/?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full max-w-md mx-auto mb-8">
      <div className="relative flex items-center border-b border-ink-3/40 focus-within:border-oxblood transition-colors">
        <span className="text-ink-3 text-sm pr-3">✻</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search the archive by name, material, or lot number…"
          suppressHydrationWarning
          className="w-full bg-transparent py-3 font-garamond italic text-lg text-ink placeholder-ink-3/50 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={clearSearch}
            className="text-ink-3 hover:text-oxblood text-xs uppercase font-fell-sc tracking-wide3 transition-colors px-2"
          >
            Clear
          </button>
        )}
        <button
          type="submit"
          suppressHydrationWarning
          className="font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-3 hover:text-oxblood transition-colors pl-3 py-3"
        >
          Search
        </button>
      </div>
    </form>
  );
}

export function SearchBar() {
  return (
    <Suspense fallback={<div className="w-full max-w-md mx-auto mb-8 h-12" />}>
      <SearchBarContent />
    </Suspense>
  );
}
