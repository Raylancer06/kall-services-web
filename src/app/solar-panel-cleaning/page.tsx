import Link from 'next/link';
import type { Metadata } from 'next';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ServiceQuoteCta } from '@/components/ServiceQuoteCta';

export const metadata: Metadata = {
  title: 'Solar Panel Cleaning',
  description:
    'Non-abrasive rooftop solar panel maintenance using soft water-fed brushes to clear dust, pollen, and bird residue without harming panel coatings.',
};

const FAQS = [
  {
    question: 'Do you use harsh chemicals on solar panels?',
    answer:
      'No. We rely on soft-bristle water-fed brushes and clean water to protect panel glass and seals.',
  },
  {
    question: 'Can you clean both residential and commercial rooftops?',
    answer:
      'Yes. Share your panel count and roof access details when requesting a quote.',
  },
];

export default function SolarPanelCleaningPage() {
  return (
    <>
      {/* SERVICE HERO: Widescreen Rooftop Visual */}
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 pt-10 pb-16">
        <div className="relative rounded-sm overflow-hidden mb-10">
          <img
            src="/images/solar-panel.jpg"
            alt="Technicians cleaning rooftop solar panels in clear morning light"
            className="w-full aspect-[16/9] max-h-[520px] object-cover"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase text-primary">
              Service 05 — Solar &amp; Rooftop Care
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Keep Your Solar Panels Clean and Performing.
            </h1>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-5">
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Non-abrasive rooftop solar panel maintenance using soft water-fed brushes to clear dust, pollen, and bird residue without harming panel coatings.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/#book"
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded font-label text-label-lg hover:bg-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  calendar_month
                </span>
                <span>Book Solar Cleaning</span>
              </Link>
              <a
                href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20Solar%20Panel%20Cleaning."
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

      {/* WHAT'S INCLUDED & PROCESS SIDE-BY-SIDE */}
      <section className="bg-surface-container-lowest border-y border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="font-label text-label-md uppercase text-primary">
                What the Service Includes
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">
                Gentle Care for Photovoltaic Arrays
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Dust and environmental buildup block sunlight from reaching solar cells. We clean residential and commercial arrays without harsh detergents or abrasive pads.
              </p>
              <ul className="font-body text-body-md text-on-surface flex flex-col gap-3 pt-2 border-t border-outline-variant">
                <li>• Soft-bristle water-fed brush washing</li>
                <li>• Removal of dust, bird droppings, and leaf debris</li>
                <li>• Aluminum frame and edge rinsing</li>
                <li>• Visual check for shading or loose debris around mounts</li>
              </ul>
            </div>

            <div className="lg:col-span-7 bg-primary text-on-primary p-8 sm:p-10 rounded-sm flex flex-col gap-6">
              <span className="font-label text-label-md uppercase text-secondary-light">
                Cleaning Process
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="border-t border-primary-container pt-4">
                  <span className="font-label text-label-md text-secondary-light tabular-nums">
                    01
                  </span>
                  <h3 className="font-title text-title-md text-on-primary mt-1">
                    Cool-Hour Scheduling
                  </h3>
                  <p className="font-body text-body-sm text-primary-tint mt-1">
                    Panels are cleaned during cooler morning or late-afternoon hours to avoid thermal shock.
                  </p>
                </div>
                <div className="border-t border-primary-container pt-4">
                  <span className="font-label text-label-md text-secondary-light tabular-nums">
                    02
                  </span>
                  <h3 className="font-title text-title-md text-on-primary mt-1">
                    Dry Debris Sweep
                  </h3>
                  <p className="font-body text-body-sm text-primary-tint mt-1">
                    Loose leaves and grit are cleared gently before water touches the glass.
                  </p>
                </div>
                <div className="border-t border-primary-container pt-4">
                  <span className="font-label text-label-md text-secondary-light tabular-nums">
                    03
                  </span>
                  <h3 className="font-title text-title-md text-on-primary mt-1">
                    Soft-Bristle Wash
                  </h3>
                  <p className="font-body text-body-sm text-primary-tint mt-1">
                    Telescopic soft brushes lift baked-on dust without scratching anti-reflective glass.
                  </p>
                </div>
                <div className="border-t border-primary-container pt-4">
                  <span className="font-label text-label-md text-secondary-light tabular-nums">
                    04
                  </span>
                  <h3 className="font-title text-title-md text-on-primary mt-1">
                    Clean Rinse &amp; Check
                  </h3>
                  <p className="font-body text-body-sm text-primary-tint mt-1">
                    Panels are rinsed clear of residue and left spotless for full sunlight exposure.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS + FAQS */}
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase text-primary">
              Benefits
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Consistent Sunlight, Safer Maintenance
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Regular cleaning helps keep your solar surface clear of light-blocking grime while avoiding the risks of DIY rooftop climbing or abrasive scrubbing.
            </p>
          </div>
          <div className="lg:col-span-7">
            <span className="font-label text-label-md uppercase text-primary block mb-4">
              FAQs
            </span>
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>

      <ServiceQuoteCta
        title="Schedule Solar Panel Care"
        description="Tell us your approximate panel count for a fast quote."
      />
    </>
  );
}
