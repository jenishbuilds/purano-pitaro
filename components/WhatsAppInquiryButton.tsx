import type { Product } from '@/lib/products';
import { site } from '@/config/site';

export function WhatsAppInquiryButton({ product }: { product: Product }) {
  const priceText = product.price ? `₹${product.price.toLocaleString('en-IN')}` : 'Price on request';
  const message = `Hello Purano Pitaro! 👋\n\nI am interested in this item:\n\n*${product.name}*\nSKU: ${product.id}\nPrice: ${priceText}\n\nLink: ${site.url}/products/${product.slug}`;
  
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodedMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center justify-center gap-4 border border-ink-3/40 bg-paper px-8 py-4 font-fell-sc text-[11px] tracking-wide3 uppercase text-ink hover:border-oxblood hover:text-oxblood transition-colors duration-300"
    >
      Enquire via WhatsApp
      <span className="inline-block h-px w-8 bg-ink-2 group-hover:w-16 group-hover:bg-oxblood transition-all duration-500"></span>
    </a>
  );
}