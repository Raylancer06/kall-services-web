import type { Metadata } from 'next';
import Link from 'next/link';
import { ScrollReveal } from '@/components/MotionEffects';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Transparent cleaning service pricing from Kall Services in Yeshwantpur, Bengaluru — Full House Cleaning (1/2/3/4 BHK), Bathroom Cleaning, Water Tank Cleaning, Club House, Solar Panel Cleaning, and Car Wash at Doorstep.',
};

const BHK_PLANS = [
  { label: '1 BHK', price: '₹2,999', note: 'Compact Apartments' },
  { label: '2 BHK', price: '₹3,999', note: 'Standard Family Homes' },
  { label: '3 BHK', price: '₹4,999', note: 'Spacious Residences' },
  { label: '4 BHK', price: '₹5,999', note: 'Large Homes & Villas' },
];

const PRICING_PACKAGES = [
  {
    number: '02',
    name: 'Water Tank Cleaning',
    price: '₹999',
    unit: '1000 Litre Tank',
    badge: 'Water Hygiene',
    description:
      'Mechanical dewatering, sludge extraction, high-pressure interior scrubbing, and food-grade tank sanitization.',
    includes: [
      'Complete draining & wet-vacuum sludge removal',
      'High-pressure wall, base & ceiling scrubbing',
      'Food-grade sanitization & fresh water rinse',
      'Lid & vent seal inspection',
    ],
    href: '/water-tank-cleaning',
  },
  {
    number: '03',
    name: 'Club House Cleaning',
    price: '₹899',
    unit: 'Per Session',
    badge: 'Community & Amenity',
    description:
      'Thorough cleaning and sanitization for apartment club houses, lounges, indoor games rooms, and common halls.',
    includes: [
      'Floor sweeping, scrubbing & mopping across common halls',
      'Seating, tables, glass doors & reception wiping',
      'Common washroom & high-touch handle sanitization',
      'Dusting of fixtures, fans & window ledges',
    ],
    href: '/#book',
  },
  {
    number: '04',
    name: 'Solar Panel Cleaning',
    price: '₹600',
    unit: 'Starting Package',
    badge: 'Solar Care',
    description:
      'Non-abrasive rooftop photovoltaic panel washing using soft water-fed brushes to restore sunlight absorption.',
    includes: [
      'Cool-hour morning or late-afternoon scheduling',
      'Soft-bristle water-fed brush wash (zero harsh chemicals)',
      'Removal of dust, pollen & bird residue',
      'Aluminum frame & mounting edge rinse',
    ],
    href: '/solar-panel-cleaning',
  },
  {
    number: '05',
    name: 'Bathroom Cleaning',
    price: '₹599',
    unit: 'Per Bathroom',
    badge: 'Deep Sanitization',
    description:
      'Targeted hard-water descaling, tile and grout detailing, chrome polishing, and hygienic sanitization.',
    includes: [
      'Hard-water stain & soap-scum removal on shower glass',
      'Tile, grout & natural stone scrubbing',
      'Tap, shower & mirror descaling and buffing',
      'Toilet, basin & drain sanitization',
    ],
    href: '/bathroom-cleaning',
  },
  {
    number: '06',
    name: 'Car Wash at Doorstep',
    price: '₹299',
    unit: 'Per Wash',
    badge: 'Doorstep Care',
    description:
      'Convenient exterior foam wash, wheel & tyre cleaning, glass wiping, and interior vacuuming right at your parking spot.',
    includes: [
      'Scratch-safe microfiber exterior wash & dry buff',
      'Wheel rim, arch & tyre dressing',
      'Windshield & window streak-free wipe',
      'Dashboard, mat & seat surface dusting',
    ],
    href: '/car-wash',
  },
  {
    number: '07',
    name: 'Glass Cleaning',
    price: '₹399',
    unit: 'Starting Package',
    badge: 'Architectural Glass',
    description:
      'Streak-free interior and exterior window, sliding door, skylight, and commercial glass partition cleaning.',
    includes: [
      'Frame, sill & sliding track dusting',
      'Low-residue microfiber glass wash',
      'Precision commercial squeegee pass',
      'Lint-free perimeter edge detailing',
    ],
    href: '/glass-cleaning',
  },
];

export default function PricingPage() {
  return (
    <>
      {/* PRICING HERO */}
      <section className="bg-primary text-on-primary">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-20">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="font-label text-label-md uppercase text-secondary-light">
              Transparent Service Rates · Yeshwantpur, Bengaluru
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              Simple, Upfront Cleaning Prices.
            </h1>
            <p className="font-body text-body-lg text-primary-tint text-pretty">
              Clear starting prices with our trained team and commercial-grade equipment included. Book your slot online or message us directly on WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
              <Link
                href="/#book"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary px-7 py-4 rounded font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  calendar_month
                </span>
                <span>Book an Appointment</span>
              </Link>
              <a
                href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20a%20cleaning%20service%20and%20confirm%20pricing."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white border border-[#25D366]/40 px-7 py-4 rounded font-label text-label-lg transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  chat
                </span>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED 01: FULL HOUSE CLEANING (1/2/3/4 BHK TIERS) */}
      <ScrollReveal>
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 pt-12 lg:pt-16">
        <div className="bg-surface-container-lowest border-2 border-primary rounded-sm overflow-hidden">
          <div className="p-6 sm:p-8 lg:p-10 border-b border-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="font-label text-label-md uppercase text-primary tabular-nums">
                01 — Most Popular Home Package
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Full House Cleaning
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Complete room-by-room deep cleaning for living areas, bedrooms, kitchen degreasing, balconies, and floors—priced transparently by home size.
              </p>
            </div>
            <Link
              href="/full-house-cleaning"
              className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline shrink-0"
            >
              <span>View Full Checklist</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-outline-variant">
            {BHK_PLANS.map((plan) => {
              const waText = encodeURIComponent(
                `Hi Kall Services, I would like to book Full House Cleaning for ${plan.label} (${plan.price}).`
              );
              return (
                <div key={plan.label} className="p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div>
                    <span className="font-label text-label-md uppercase text-primary block">
                      {plan.label}
                    </span>
                    <span className="font-display text-display-md-mobile sm:text-display-md text-on-surface tabular-nums block mt-2">
                      {plan.price}
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant block mt-1">
                      {plan.note}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <a
                      href={`https://wa.me/919742714766?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white px-4 py-3 rounded font-label text-label-md transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        chat
                      </span>
                      <span>Book {plan.label}</span>
                    </a>
                    <Link
                      href="/#book"
                      className="text-center font-label text-label-sm text-primary hover:underline py-1"
                    >
                      Schedule Online →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* OTHER SERVICES PRICING GRID */}
      <ScrollReveal delayMs={80}>
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-10 lg:py-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PRICING_PACKAGES.map((pkg) => {
            const waText = encodeURIComponent(
              `Hi Kall Services, I would like to book ${pkg.name} (${pkg.price} - ${pkg.unit}).`
            );
            return (
              <article
                key={pkg.number}
                className="bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors rounded-sm flex flex-col justify-between overflow-hidden"
              >
                <div className="p-6 sm:p-8 flex flex-col gap-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-label text-label-md text-primary tabular-nums">
                      {pkg.number} — {pkg.badge}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-headline text-headline-md text-on-surface">{pkg.name}</h2>
                    <div className="mt-3 flex items-baseline gap-2.5">
                      <span className="font-display text-display-md-mobile sm:text-display-md text-primary tabular-nums">
                        {pkg.price}
                      </span>
                      <span className="font-label text-label-md text-on-surface-variant">
                        / {pkg.unit}
                      </span>
                    </div>
                  </div>

                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {pkg.description}
                  </p>

                  <ul className="pt-4 border-t border-outline-variant flex flex-col gap-2.5">
                    {pkg.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 font-body text-body-sm text-on-surface"
                      >
                        <span
                          className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 sm:px-8 py-5 border-t border-outline-variant bg-surface-container-low/60 flex flex-col gap-2.5">
                  <a
                    href={`https://wa.me/919742714766?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white px-5 py-3.5 rounded font-label text-label-lg transition-colors"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      chat
                    </span>
                    <span>Book via WhatsApp</span>
                  </a>
                  <div className="flex items-center justify-between pt-1">
                    <Link
                      href="/#book"
                      className="font-label text-label-md text-primary hover:underline"
                    >
                      Schedule Online →
                    </Link>
                    <Link
                      href={pkg.href}
                      className="font-label text-label-md text-on-surface-variant hover:text-primary"
                    >
                      Service Details
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      </ScrollReveal>
    </>
  );
}
