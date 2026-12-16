import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqAccordion } from '@/components/FaqAccordion';
import { ServiceQuoteCta } from '@/components/ServiceQuoteCta';

export const metadata: Metadata = {
  title: 'Car Wash at Doorstep',
  description:
    'Doorstep car wash service in Yeshwantpur, Bengaluru starting at ₹299 — exterior foam wash, wheel cleaning, glass wiping, and interior dusting at your parking spot.',
};

const FAQS = [
  {
    question: 'Do I need to bring my car to a service centre?',
    answer:
      'No. Our technician comes directly to your home or apartment parking spot in Yeshwantpur and across Bengaluru.',
  },
  {
    question: 'What is included in the ₹299 Car Wash at Doorstep?',
    answer:
      'Exterior microfiber wash and dry buff, wheel & tyre cleaning, windshield and window wiping, and interior dashboard & mat dusting.',
  },
];

export default function CarWashPage() {
  return (
    <>
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 pt-8 pb-16 lg:pt-14 lg:pb-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md uppercase text-primary">
              Service 06 — Doorstep Car Care · ₹299
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Car Wash at Your Doorstep.
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Skip the queue at the wash bay. Kall Services brings scratch-safe microfiber washing, wheel detailing, and interior dusting right to your apartment or home parking spot—starting at ₹299.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
              <Link
                href="/#book"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded font-label text-label-lg hover:bg-primary-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  calendar_month
                </span>
                <span>Book Car Wash (₹299)</span>
              </Link>
              <a
                href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20Car%20Wash%20at%20Doorstep%20(%E2%82%B9299)."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white px-6 py-3.5 rounded font-label text-label-lg transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <img
              src="/images/car-wash.jpg"
              alt="Kall Services technician washing a car at an Indian apartment driveway"
              className="w-full aspect-[16/10] object-cover rounded-sm"
            />
          </div>
        </div>
      </section>

      <section className="bg-surface-container-lowest border-y border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-14 lg:py-section">
          <div className="max-w-2xl mb-10">
            <span className="font-label text-label-md uppercase text-primary block mb-2">
              What Is Included
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Complete Doorstep Care in One Visit
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-surface-container-low p-6 rounded-sm flex flex-col gap-2">
              <span className="font-label text-label-md text-primary tabular-nums">01</span>
              <h3 className="font-title text-title-md text-on-surface">Exterior Foam Wash</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Gentle pH-balanced wash with clean microfiber mitts to lift road dust without swirl marks.
              </p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-sm flex flex-col gap-2">
              <span className="font-label text-label-md text-primary tabular-nums">02</span>
              <h3 className="font-title text-title-md text-on-surface">Wheels &amp; Tyres</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Scrubbing brake dust from alloy rims, wheel arches, and sidewalls.
              </p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-sm flex flex-col gap-2">
              <span className="font-label text-label-md text-primary tabular-nums">03</span>
              <h3 className="font-title text-title-md text-on-surface">Glass &amp; Mirrors</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Streak-free cleaning of windshields, side windows, and rear-view mirrors.
              </p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-sm flex flex-col gap-2">
              <span className="font-label text-label-md text-primary tabular-nums">04</span>
              <h3 className="font-title text-title-md text-on-surface">Interior Dusting</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Wiping dashboard, door panels, console, and shaking out floor mats.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-14 lg:py-section">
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
      </section>

      <ServiceQuoteCta
        title="Book Your Doorstep Car Wash (₹299)"
        description="Available across Yeshwantpur and Bengaluru—book your preferred time slot today."
      />
    </>
  );
}
