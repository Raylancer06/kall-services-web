import Link from 'next/link';
import type { Metadata } from 'next';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ServiceQuoteCta } from '@/components/ServiceQuoteCta';

export const metadata: Metadata = {
  title: 'Bathroom Cleaning',
  description:
    'Targeted descaling, tile and grout detailing, and hygienic sanitization tailored to stone, ceramic, chrome, and frameless glass bathrooms.',
};

const FAQS = [
  {
    question: 'Can you remove stubborn hard-water stains from shower glass?',
    answer:
      'Yes, we use non-abrasive mineral scale removers designed to restore clarity without scratching glass.',
  },
  {
    question: 'Is this safe for marble or travertine bathrooms?',
    answer:
      'Yes. We use pH-neutral stone-safe cleaners on natural stone surfaces to preserve sealants and polish.',
  },
];

export default function BathroomCleaningPage() {
  return (
    <>
      {/* SERVICE HERO: Portrait-Led Magazine Split */}
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 pt-10 pb-16 lg:pt-14 lg:pb-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <img
              src="/images/bathroom-cleaning.jpg"
              alt="Kallservices specialist polishing a frameless bathroom shower enclosure"
              className="w-full aspect-[3/4] object-cover rounded-sm"
            />
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase text-primary">
              Service 03 — Sanitization &amp; Descaling
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Bring Back the Freshness.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Targeted descaling, tile and grout detailing, and hygienic sanitization tailored to stone, ceramic, chrome, and frameless glass bathrooms.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/#book"
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded font-label text-label-lg hover:bg-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  calendar_month
                </span>
                <span>Book Bathroom Cleaning</span>
              </Link>
              <a
                href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20Bathroom%20Cleaning."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary px-6 py-3.5 rounded font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SURFACE-SPECIFIC CARE */}
      <section id="included" className="bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
          <div className="max-w-2xl mb-10">
            <span className="font-label text-label-md uppercase text-primary block mb-2">
              What the Service Includes
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Detail Work for Every Surface
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-sm flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-on-surface">
                Shower Glass &amp; Partitions
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Removal of hard-water spots, soap film, and mineral haze without scratching coated glass.
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-sm flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-on-surface">
                Tiles, Grout &amp; Stonework
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Gentle, pH-appropriate scrubbing for ceramic, porcelain, and natural stone walls and floors.
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-sm flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-on-surface">
                Fixtures, Taps &amp; Vanity
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Polishing brushed nickel, chrome, or matte-black fittings alongside basin and mirror detailing.
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-sm flex flex-col gap-2">
              <h3 className="font-title text-title-lg text-on-surface">
                Sanitaryware &amp; Ventilation
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Deep sanitization of toilets, drains, exhaust grilles, and cabinetry exteriors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HORIZONTAL 3-PHASE PROCESS */}
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
        <span className="font-label text-label-md uppercase text-primary block mb-2">
          Cleaning Process
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-10">
          Three Focused Phases
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-outline-variant pt-8">
          <div className="flex flex-col gap-3">
            <span className="font-display text-headline-lg text-primary tabular-nums">01</span>
            <h3 className="font-title text-title-lg text-on-surface">
              Surface Assessment &amp; Pre-Treatment
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              We identify natural stone vs. ceramic finishes and apply targeted descalers where water scale has built up.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-display text-headline-lg text-primary tabular-nums">02</span>
            <h3 className="font-title text-title-lg text-on-surface">
              Deep Scrubbing &amp; Sanitization
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Grout lines, enclosures, fixtures, and sanitaryware are detailed with color-coded microfiber tools.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-display text-headline-lg text-primary tabular-nums">03</span>
            <h3 className="font-title text-title-lg text-on-surface">
              Rinse, Buff &amp; Dry Finish
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Glass and metal fittings are buffed streak-free and floors are left dry and ready for use.
            </p>
          </div>
        </div>
      </section>

      {/* BENEFITS & FAQS SPLIT */}
      <section className="bg-surface-container-lowest border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-label-md uppercase text-primary">
                Benefits
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Protected Finishes, Hygienic Surfaces
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Using harsh acids on marble or coated glass causes permanent etching. Our team matches the chemistry and pad to your bathroom&#39;s exact materials.
              </p>
            </div>
            <div className="lg:col-span-7">
              <span className="font-label text-label-md uppercase text-primary block mb-4">
                FAQs
              </span>
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </div>
      </section>

      <ServiceQuoteCta
        title="Refresh Your Bathrooms Today"
        description="Tell us how many bathrooms need care for a fast, clear quote."
      />
    </>
  );
}
