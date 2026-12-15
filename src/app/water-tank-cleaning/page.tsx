import Link from 'next/link';
import type { Metadata } from 'next';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ServiceQuoteCta } from '@/components/ServiceQuoteCta';

export const metadata: Metadata = {
  title: 'Water Tank Cleaning',
  description:
    'Systematic draining, sediment removal, high-pressure scrubbing, and sanitization for overhead and underground water storage tanks.',
};

const FAQS = [
  {
    question: 'What types of water tanks do you clean?',
    answer:
      'We service overhead plastic, stainless steel, and concrete storage tanks for both residential and commercial properties.',
  },
  {
    question: 'Should I empty the tank before the team arrives?',
    answer:
      'Turning off the supply valve beforehand helps, and our team brings pumps to handle remaining water and sediment.',
  },
];

export default function WaterTankCleaningPage() {
  return (
    <>
      {/* SERVICE HERO: Brand Navy Editorial Band */}
      <section className="bg-primary text-on-primary">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-14 lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="font-label text-label-md uppercase text-secondary-light">
                Service 02 — Water Hygiene
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
                Cleaner Tanks. Better Water Hygiene.
              </h1>
              <p className="font-body text-body-lg text-primary-tint max-w-prose text-pretty">
                Systematic draining, sediment removal, high-pressure scrubbing, and sanitization for overhead and underground water storage tanks.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/#book"
                  className="inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary px-6 py-3.5 rounded font-label text-label-lg hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    calendar_month
                  </span>
                  <span>Schedule Tank Cleaning</span>
                </Link>
                <a
                  href="#process"
                  className="inline-flex items-center justify-center border border-primary-tint text-on-primary px-6 py-3.5 rounded font-label text-label-lg hover:bg-primary-container transition-colors"
                >
                  <span>View Sanitization Stages</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src="/images/water-tank.jpg"
                alt="Technician cleaning a water storage tank with commercial equipment"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE INTRODUCTION & VERTICAL TIMELINE PROCESS */}
      <section
        id="process"
        className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase text-primary">
              Why Tank Maintenance Matters
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Protecting Stored Water at the Source
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Over time, sediment, biofilm, and mineral residue settle inside residential and commercial storage tanks. Kall Services follows a disciplined multi-stage cleaning sequence using dedicated pumping and pressure-washing equipment.
            </p>
            <div className="bg-surface-container-low p-6 rounded-sm flex flex-col gap-3 mt-2">
              <h3 className="font-title text-title-md text-on-surface">
                What the Service Includes
              </h3>
              <ul className="font-body text-body-sm text-on-surface-variant flex flex-col gap-2">
                <li>• Mechanical dewatering and sludge extraction</li>
                <li>• High-pressure interior wall and ceiling scrubbing</li>
                <li>• Food-grade tank surface sanitization</li>
                <li>• Final rinse and lid/seal inspection</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase text-primary">
              Cleaning Process
            </span>
            <div className="border-l-2 border-primary pl-6 flex flex-col gap-8">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary tabular-nums">
                  Stage 01
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Draining &amp; Surround Preparation
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  The tank is safely drained and the access perimeter is prepared to protect surrounding roof or utility areas.
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary tabular-nums">
                  Stage 02
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Sludge &amp; Sediment Removal
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Accumulated silt and debris at the tank base are extracted with dedicated wet-vacuum equipment.
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary tabular-nums">
                  Stage 03
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  High-Pressure Wall Scrubbing
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Interior walls, corners, and baffles are washed to remove residue and mineral buildup.
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary tabular-nums">
                  Stage 04
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Sanitization &amp; Final Flush
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Surfaces are treated, thoroughly rinsed, and readied for fresh water refill.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS + FAQS */}
      <section className="bg-surface-container-lowest border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-label-md uppercase text-primary">
                Benefits
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Clean Storage Without Disruption
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Scheduled water tank cleaning supports cleaner household water, reduces sediment reaching plumbing fixtures, and keeps lids and vents properly checked.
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
        title="Book Your Water Tank Inspection & Clean"
        description="Share your tank capacity and type for a clear quote."
      />
    </>
  );
}
