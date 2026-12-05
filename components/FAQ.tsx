'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'Are all items authentic antiques?',
    a: 'Yes. Every piece in our archive is authenticated and documented. We provide the era, origin, and material for each item. If we ever don\'t know something, we say so honestly — we believe collectors deserve the truth.',
  },
  {
    q: 'How do I purchase an item?',
    a: 'There is no online checkout — every purchase is a personal conversation. Click "Enquire via WhatsApp" on any product page, and your message will open with the item details pre-filled. We\'ll reply with availability, shipping options, and payment methods.',
  },
  {
    q: 'Can you ship internationally?',
    a: 'Yes. We ship worldwide. Antiques are double-boxed, wrapped by hand, and fully insured. Shipping cost depends on the item\'s weight and destination — we\'ll quote it before you commit.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'Bank transfer (NEFT/RTGS for Indian customers, wire transfer internationally), UPI, and PayPal for overseas purchases. Payment details are shared once you confirm you want the item.',
  },
  {
    q: 'Is each item really unique?',
    a: 'Absolutely. Every listing is one-of-one. Once sold, it does not return. We never sell duplicates. This is why we recommend enquiring early if a piece catches your eye.',
  },
  {
    q: 'Do you accept returns?',
    a: 'Every piece is documented with photographs and detailed descriptions before purchase. If a piece arrives damaged, we arrange a return and full refund. We do not accept returns for change of mind, as these are singular treasures.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="py-20 lg:py-32 relative border-y border-ink-3/25"
      style={{ backgroundColor: '#DBCBAA' }}
    >
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="text-center mb-14 lg:mb-20">
          <p className="font-cinzel text-[10px] tracking-ultra uppercase text-gold-dk">
            Before You Inquire
          </p>
          <h3 className="mt-3 font-fell text-3xl sm:text-4xl italic text-oxblood">
            Frequently Asked
          </h3>
          <div className="mt-5 w-full max-w-xs mx-auto h-px bg-ink-3/30"></div>
          <p className="mt-6 font-garamond italic text-ink-3 max-w-xl mx-auto">
            Everything you need to know before welcoming a piece into your home.
          </p>
        </div>

        {/* Accordion */}
        <div className="border-y border-ink-3/25">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="border-b border-ink-3/25 last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  suppressHydrationWarning
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 cursor-pointer text-left py-6 lg:py-8 px-2 lg:px-4"
                >
                  <div className="flex items-start gap-5 flex-1">
                    <span
                      className={`font-cinzel text-[11px] tracking-ultra uppercase pt-1 shrink-0 ${
                        isOpen ? 'text-oxblood' : 'text-gold-dk'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h4
                      className={`font-fell text-lg sm:text-xl lg:text-2xl ${
                        isOpen ? 'text-oxblood' : 'text-ink'
                      }`}
                    >
                      {faq.q}
                    </h4>
                  </div>

                  <span
                    className={`shrink-0 w-8 h-8 border rounded-full flex items-center justify-center transition-transform duration-300 ease-out ${
                      isOpen
                        ? 'rotate-45 border-oxblood text-oxblood'
                        : 'border-ink-3/40 text-ink-3'
                    }`}
                    style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                  >
                    <svg
                      className="w-3 h-3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>

                {/*
                  PANEL: When open, content is rendered.
                  When closed, nothing is rendered.
                  The fade + slide animation runs on transform + opacity only.
                  No height animation = zero layout work = perfectly smooth.
                */}
                {isOpen && (
                  <div
                    style={{
                      animation: 'faqReveal 320ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <div className="px-2 lg:px-4">
                      <div className="pl-11 lg:pl-12 pr-12 pb-6 lg:pb-8">
                        <p className="font-garamond italic text-base lg:text-lg text-ink-2 leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <p className="mt-14 text-center font-garamond italic text-ink-3 max-w-xl mx-auto">
          Have a question that isn't answered here?{' '}
          <a href="/#contact" className="text-oxblood hover:underline not-italic font-medium">
            Write to us
          </a>{' '}
          — we usually reply within a few hours.
        </p>

      </div>
    </section>
  );
}