import type { MetadataRoute } from 'next';

export const dynamic = "force-static";

import { getAllProducts } from '@/lib/products';
import { categories } from '@/config/categories';
import { site } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const products = getAllProducts();

  const productUrls: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${site.url}/products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const collectionUrls: MetadataRoute.Sitemap = categories
    .filter((c) => c.slug !== 'all')
    .map((cat) => ({
      url: `${site.url}/collections/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    }));

  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${site.url}/archive`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${site.url}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...collectionUrls,
    ...productUrls,
  ];
}