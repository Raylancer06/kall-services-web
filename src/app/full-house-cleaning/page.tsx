import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqAccordion } from '@/components/FaqAccordion';

export const metadata: Metadata = {
  title: 'Full House Cleaning',
  description:
    'Comprehensive room-by-room cleaning designed around your home’s materials, layout, and daily rhythm—delivered by a trained Kallservices team.',
};

const FAQS = [
  {
    question: 'Do I need to supply cleaning products or equipment?',
    answer:
      'No. Our team arrives with commercial-grade vacuums, microfiber systems, and surface-appropriate cleaning solutions.',
  },
  {
    question: 'Can I include bathroom or glass cleaning in the same visit?',
    answer:
      'Yes. Mention any additional rooms or exterior glass when requesting your quote so we can plan the right team size.',
  },
  {
    question: 'How is the quote calculated?',
    answer:
      'Quotes are based on home size, number of rooms, and whether deep-cleaning tasks are included.',
  },
];

export default function FullHouseCleaningPage() {
  return (
    <>
      {/* SERVICE HERO: Asymmetric Split */}
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 pt-10 pb-16 lg:pt-16 lg:pb-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase text-primary">
              Service 01 — Residential Care
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              A Cleaner Home. A Fresher Everyday.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Comprehensive room-by-room cleaning designed around your home&#39;s materials, layout, and daily rhythm—delivered by a trained Kall Services team.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/#book"
                className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded font-label text-label-lg hover:bg-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  calendar_month
                </span>
                <span>Book Home Cleaning</span>
              </Link>
              <a
                href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20Full%20House%20Cleaning."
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
          <div className="lg:col-span-6">
            <img
              src="/images/full-house.jpg"
              alt="Kallservices specialists cleaning a bright modern living room"
              className="w-full aspect-[4/3] object-cover rounded-sm"
            />
          </div>
        </div>
      </section>

      {/* SERVICE INTRODUCTION + ROOM-BY-ROOM MATRIX */}
      <section className="bg-surface-container-lowest border-y border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-outline-variant">
            <div className="lg:col-span-5">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Structured Care for Every Room in Your Home
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Whether preparing a residence for move-in, refreshing after seasonal wear, or scheduling thorough recurring care, we work systematically from upper surfaces to floors using tools matched to wood, stone, tile, and upholstery.
              </p>
            </div>
          </div>

          <div className="pt-12">
            <span className="font-label text-label-md uppercase text-primary block mb-6">
              What the Service Includes
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="border-t border-outline-variant pt-5 flex flex-col gap-3">
                <h3 className="font-title text-title-lg text-on-surface">
                  Living &amp; Dining Areas
                </h3>
                <ul className="font-body text-body-sm text-on-surface-variant flex flex-col gap-2">
                  <li>Dusting shelving, trims, and light fixtures</li>
                  <li>Vacuuming carpets, rugs, and upholstery</li>
                  <li>Mopping hardwood, tile, or stone floors</li>
                </ul>
              </div>
              <div className="border-t border-outline-variant pt-5 flex flex-col gap-3">
                <h3 className="font-title text-title-lg text-on-surface">
                  Kitchen &amp; Pantry
                </h3>
                <ul className="font-body text-body-sm text-on-surface-variant flex flex-col gap-2">
                  <li>Degreasing countertops, backsplash, and hob</li>
                  <li>Wiping cabinet exteriors and appliance fronts</li>
                  <li>Sanitizing sinks, taps, and waste zones</li>
                </ul>
              </div>
              <div className="border-t border-outline-variant pt-5 flex flex-col gap-3">
                <h3 className="font-title text-title-lg text-on-surface">
                  Bedrooms &amp; Studies
                </h3>
                <ul className="font-body text-body-sm text-on-surface-variant flex flex-col gap-2">
                  <li>Detailed surface and wardrobe exterior wiping</li>
                  <li>Window sills, baseboards, and door frames</li>
                  <li>Under-bed vacuuming and floor finishing</li>
                </ul>
              </div>
              <div className="border-t border-outline-variant pt-5 flex flex-col gap-3">
                <h3 className="font-title text-title-lg text-on-surface">
                  Entryways &amp; Balconies
                </h3>
                <ul className="font-body text-body-sm text-on-surface-variant flex flex-col gap-2">
                  <li>Sweeping and washing balcony or patio floors</li>
                  <li>Wiping railings and interior door glass</li>
                  <li>High-touch switch and handle sanitization</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLEANING PROCESS + BENEFITS */}
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase text-primary">
              Cleaning Process
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              How Each Visit Flows
            </h2>
            <div className="divide-y divide-outline-variant border-y border-outline-variant">
              <div className="py-5 flex gap-5">
                <span className="font-label text-label-lg text-primary tabular-nums">01</span>
                <div>
                  <h3 className="font-title text-title-md text-on-surface">
                    Walkthrough &amp; Surface Check
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    We note delicate finishes, priority rooms, and any specific household requests.
                  </p>
                </div>
              </div>
              <div className="py-5 flex gap-5">
                <span className="font-label text-label-lg text-primary tabular-nums">02</span>
                <div>
                  <h3 className="font-title text-title-md text-on-surface">
                    Dry Dusting &amp; High-Surface Care
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    Cobwebs, vents, and elevated ledges are cleared before lower surfaces are treated.
                  </p>
                </div>
              </div>
              <div className="py-5 flex gap-5">
                <span className="font-label text-label-lg text-primary tabular-nums">03</span>
                <div>
                  <h3 className="font-title text-title-md text-on-surface">
                    Detailed Wet Cleaning &amp; Sanitization
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    Kitchens, fixtures, and high-touch points are cleaned with surface-safe solutions.
                  </p>
                </div>
              </div>
              <div className="py-5 flex gap-5">
                <span className="font-label text-label-lg text-primary tabular-nums">04</span>
                <div>
                  <h3 className="font-title text-title-md text-on-surface">
                    Floor Finishing &amp; Final Inspection
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    Every room is vacuumed, mopped, and reviewed before handover.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 flex flex-col gap-6">
            <img
              src="/images/brand-interior.jpg"
              alt="Freshly cleaned living room with natural light"
              className="w-full aspect-[4/3] object-cover rounded-sm"
            />
            <div className="bg-surface-container-low p-6 rounded-sm flex flex-col gap-4">
              <h3 className="font-title text-title-lg text-on-surface">Key Benefits</h3>
              <ul className="font-body text-body-md text-on-surface-variant flex flex-col gap-2.5">
                <li>• Consistent standards across every room</li>
                <li>• Surface-appropriate tools brought by our team</li>
                <li>• Flexible one-time or scheduled visits</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <span className="font-label text-label-md uppercase text-primary block mb-2">
                FAQs
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Common Questions
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE CTA */}
      <section id="quote" className="bg-surface-container-lowest border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16">
          <div className="bg-primary text-on-primary p-8 sm:p-12 rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl flex flex-col gap-3">
              <span className="font-label text-label-md uppercase text-secondary-light">
                Ready When You Are
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
                Ready for a Fresher Home?
              </h2>
              <p className="font-body text-body-md text-primary-tint">
                Tell us about your residence and schedule a convenient arrival slot with Kall Services.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                href="/#book"
                className="inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary px-6 py-3.5 rounded font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  calendar_month
                </span>
                <span>Book Appointment</span>
              </Link>
              <a
                href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20Full%20House%20Cleaning."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-secondary-light text-on-primary px-6 py-3.5 rounded font-label text-label-lg hover:bg-primary-container transition-colors"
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
    </>
  );
}
