// config/categories.ts
export const categories = [
  { slug: 'all', name: 'All Items' },
  { slug: 'german-silver', name: 'German Silver' },
  { slug: 'brass', name: 'Brass' },
  { slug: 'antique-pots', name: 'Antique Pots' },
];

export function getCategoryName(slug: string): string {
  return categories.find((c) => c.slug === slug)?.name ?? 'All Items';
}