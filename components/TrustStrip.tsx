const trustItems = [
  '100% Authentic',
  'Handcrafted Antiques',
  'Free Worldwide Shipping',
  'WhatsApp Support',
  'Est. MCMXXIV',
];

export function TrustStrip() {
  return (
    <section className="relative bg-paper-2 paper-deep border-y border-ink-3/25 py-5">
      <div className="max-w-375 mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {trustItems.map((item, i) => (
            <div key={item} className="flex items-center gap-8">
              <span className="font-fell-sc text-[10px] tracking-ultra uppercase text-ink-2 whitespace-nowrap">
                {item}
              </span>
              {i < trustItems.length - 1 && (
                <span className="text-gold-dk text-[10px] hidden sm:inline">❦</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}