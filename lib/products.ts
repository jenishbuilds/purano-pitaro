// lib/products.ts
import productsData from '@/data/products.json';

export type Product = typeof productsData[0];

export function getAllProducts(): Product[] {
  return productsData;
}

export function getProductBySlug(slug: string): Product | undefined {
  return productsData.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return productsData.map((p) => p.slug);
}

export function getRelatedProducts(currentProduct: Product, limit = 4): Product[] {
  // First, try to find products in the same category
  const sameCategory = productsData.filter(
    (p) => p.category === currentProduct.category && p.id !== currentProduct.id
  );

  // If we have enough, return them
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  // Otherwise, fill the rest with products from other categories
  const others = productsData.filter(
    (p) => p.category !== currentProduct.category && p.id !== currentProduct.id
  );

  return [...sameCategory, ...others].slice(0, limit);
}