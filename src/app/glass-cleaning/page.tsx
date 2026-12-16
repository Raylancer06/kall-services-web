import Link from 'next/link';
import type { Metadata } from 'next';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ServiceQuoteCta } from '@/components/ServiceQuoteCta';

export const metadata: Metadata = {
  title: 'Glass Cleaning',
  description:
    'Streak-free cleaning for expansive residential windows, glass partitions, balustrades, and commercial storefronts.',
};

const FAQS = [
  {
    question: 'Do you clean both interior and exterior glass?',
    answer:
      'Yes. We clean interior panes, accessible exterior windows, and multi-panel sliding doors.',
  },
  {
    question: 'Are window frames and tracks included?',
    answer:
      'Yes, basic frame and sill wiping is part of every glass cleaning appointment.',
  },
];

export default function GlassCleaningPage() {
  return (
    <>
      {/* SERVICE HERO: Full-Width Typographic Header + Framed Photography */}
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase text-primary">
              Service 04 — Architectural Glass · Starting ₹399
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Crystal-Clear Views. Beautiful Spaces.
            </h1>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-5">
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Streak-free cleaning for expansive residential windows, glass partitions, balustrades, and commercial storefronts.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#book"
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3 rounded font-label text-label-lg hover:bg-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  calendar_month
                </span>
                <span>Book Glass Cleaning (₹399)</span>
              </Link>
              <a
                href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20Glass%20Cleaning."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white px-5 py-3 rounded font-label text-label-lg transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <img
          src="/images/glass-cleaning.jpg"
          alt="Glass cleaning technician detailing tall architectural windows"
          className="w-full aspect-[16/9] max-h-[540px] object-cover rounded-sm"
        />
      </section>

      {/* RESIDENTIAL & COMMERCIAL SCOPE */}
      <section className="bg-surface-container-lowest border-y border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="border-l-2 border-primary pl-6 flex flex-col gap-3">
              <span className="font-label text-label-md uppercase text-primary">
                Residential Glass
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Homes, Villas &amp; Apartments
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Interior and exterior window panes, sliding glass doors, skylights, balcony glass balustrades, and frame track detailing.
              </p>
            </div>
            <div className="border-l-2 border-secondary pl-6 flex flex-col gap-3">
              <span className="font-label text-label-md uppercase text-primary">
                Commercial Glass
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Offices, Showrooms &amp; Storefronts
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Street-level facades, interior conference partitions, entrance doors, and multi-panel lobby glazing kept clear for natural daylight.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STREAK-FREE METHOD + FAQS */}
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <span className="font-label text-label-md uppercase text-primary block mb-2">
              Cleaning Process
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-8">
              The Streak-Free Method
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-surface-container-low p-6 rounded-sm flex flex-col gap-2">
                <span className="font-label text-label-md text-primary tabular-nums">01</span>
                <h3 className="font-title text-title-md text-on-surface">
                  Frame &amp; Track Dusting
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Sills, tracks, and mullions are cleared of dry dust before any water is applied.
                </p>
              </div>
              <div className="bg-surface-container-low p-6 rounded-sm flex flex-col gap-2">
                <span className="font-label text-label-md text-primary tabular-nums">02</span>
                <h3 className="font-title text-title-md text-on-surface">
                  Microfiber Wash
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Low-residue glass solution loosens atmospheric grime, fingerprints, and rain spots.
                </p>
              </div>
              <div className="bg-surface-container-low p-6 rounded-sm flex flex-col gap-2">
                <span className="font-label text-label-md text-primary tabular-nums">03</span>
                <h3 className="font-title text-title-md text-on-surface">
                  Precision Squeegee Pass
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Commercial rubber blades clear moisture cleanly in overlapping strokes.
                </p>
              </div>
              <div className="bg-surface-container-low p-6 rounded-sm flex flex-col gap-2">
                <span className="font-label text-label-md text-primary tabular-nums">04</span>
                <h3 className="font-title text-title-md text-on-surface">
                  Edge &amp; Sill Detailing
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Lint-free cloths dry perimeter edges so no drips or streaks remain.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase text-primary">FAQs</span>
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      <ServiceQuoteCta
        title="Bring Back Natural Daylight"
        description="Request a free quote for residential windows or commercial glass."
      />
    </>
  );
}
