import Link from 'next/link';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseParams: Record<string, string>;
}

export function Pagination({ currentPage, totalPages, baseParams }: PaginationProps) {
  if (totalPages <= 1) return null;

  const buildHref = (page: number) => {
    const params = new URLSearchParams(baseParams);
    if (page > 1) {
      params.set('page', page.toString());
    } else {
      params.delete('page');
    }
    const qs = params.toString();
    return qs ? `/archive?${qs}` : '/archive';
  };

  // Build the list of page numbers with ellipsis
  const getPageNumbers = (): (number | 'ellipsis')[] => {
    const pages: (number | 'ellipsis')[] = [];
    const delta = 1;

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    pages.push(1);
    if (currentPage > 3) pages.push('ellipsis');

    const start = Math.max(2, currentPage - delta);
    const end = Math.min(totalPages - 1, currentPage + delta);
    for (let i = start; i <= end; i++) pages.push(i);

    if (currentPage < totalPages - 2) pages.push('ellipsis');
    pages.push(totalPages);

    return pages;
  };

  const pages = getPageNumbers();
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <nav className="mt-16 flex flex-col items-center gap-8" aria-label="Catalogue pagination">
      {/* Page numbers */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {pages.map((page, i) => {
          if (page === 'ellipsis') {
            return (
              <span key={`e-${i}`} className="px-2 font-fell-sc text-[12px] text-ink-3/50">
                ⋯
              </span>
            );
          }
          const isActive = page === currentPage;
          return (
            <Link
              key={page}
              href={buildHref(page)}
              className={`w-10 h-10 flex items-center justify-center font-fell-sc text-[11px] tracking-wide3 border transition-colors ${
                isActive
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-paper text-ink-2 border-ink-3/40 hover:border-oxblood hover:text-oxblood'
              }`}
            >
              {page}
            </Link>
          );
        })}
      </div>

      {/* Prev / Next */}
      <div className="flex items-center gap-8">
        {hasPrev ? (
          <Link
            href={buildHref(currentPage - 1)}
            className="font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-2 hover:text-oxblood transition-colors"
          >
            ← Previous
          </Link>
        ) : (
          <span className="font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-3/30 cursor-not-allowed">
            ← Previous
          </span>
        )}
        <span className="w-8 h-px bg-ink-3/40"></span>
        {hasNext ? (
          <Link
            href={buildHref(currentPage + 1)}
            className="font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-2 hover:text-oxblood transition-colors"
          >
            Next →
          </Link>
        ) : (
          <span className="font-fell-sc text-[10px] tracking-wide3 uppercase text-ink-3/30 cursor-not-allowed">
            Next →
          </span>
        )}
      </div>
    </nav>
  );
}