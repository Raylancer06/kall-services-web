import type { Metadata } from 'next';
import Link from 'next/link';
import { BeforeAfterCompare, type BeforeAfterItem } from '@/components/BeforeAfterCompare';

export const metadata: Metadata = {
  title: 'Before & After Cleaning Photos',
  description:
    'See real before and after cleaning transformations by Kall Services in Yeshwantpur, Bengaluru across Full House, Bathroom, Water Tank, Glass, and Solar Panel Cleaning.',
};

const COMPARISONS: BeforeAfterItem[] = [
  {
    id: 'house',
    number: '01',
    title: 'Full House Cleaning',
    price: 'From ₹2,999 (1–4 BHK)',
    summary:
      'Dusty marble floors, smudged balcony glass, and dull woodwork restored to a spotless, sunlit finish.',
    beforeSrc: '/images/before-house.jpg',
    beforeAlt: 'Dusty Indian living room before cleaning',
    afterSrc: '/images/full-house.jpg',
    afterAlt: 'Spotless Indian living room after Kall Services cleaning',
  },
  {
    id: 'bathroom',
    number: '02',
    title: 'Bathroom Cleaning',
    price: '₹599',
    summary:
      'Stubborn hard-water limescale and soap film removed from frameless glass, stone vanities, and chrome fixtures.',
    beforeSrc: '/images/before-bathroom.jpg',
    beforeAlt: 'Indian bathroom shower glass with hard-water stains before cleaning',
    afterSrc: '/images/bathroom-cleaning.jpg',
    afterAlt: 'Polished frameless glass shower and vanity after cleaning',
  },
  {
    id: 'tank',
    number: '03',
    title: 'Water Tank Cleaning (1000L)',
    price: '₹999',
    summary:
      'Accumulated tank-bottom sludge, algae film, and mineral deposits extracted and sanitized with high-pressure gear.',
    beforeSrc: '/images/before-tank.jpg',
    beforeAlt: 'Rooftop water tank interior with sediment before cleaning',
    afterSrc: '/images/water-tank.jpg',
    afterAlt: 'Technician pressure-washing and sanitizing rooftop water tank',
  },
  {
    id: 'glass',
    number: '04',
    title: 'Glass & Window Cleaning',
    price: 'On Quote',
    summary:
      'Rain-streaked, dusty architectural windows cleared to streak-free transparency inside and out.',
    beforeSrc: '/images/before-glass.jpg',
    beforeAlt: 'Streaked and dusty floor-to-ceiling glass windows before cleaning',
    afterSrc: '/images/glass-cleaning.jpg',
    afterAlt: 'Crystal-clear architectural glass after squeegee cleaning',
  },
  {
    id: 'solar',
    number: '05',
    title: 'Solar Panel Cleaning',
    price: '₹600',
    summary:
      'Dust and bird residue gently washed away with soft water-fed brushes for maximum sunlight exposure.',
    beforeSrc: '/images/before-solar.jpg',
    beforeAlt: 'Dust-covered rooftop solar panels before cleaning',
    afterSrc: '/images/solar-panel.jpg',
    afterAlt: 'Clean rooftop solar panels after soft-brush washing',
  },
  {
    id: 'car',
    number: '06',
    title: 'Car Wash at Doorstep',
    price: '₹299',
    summary:
      'Road dust, dried mud splashes, and dusty windshields transformed into a showroom-clean finish at your driveway.',
    beforeSrc: '/images/before-car-wash.jpg',
    beforeAlt: 'Dusty SUV parked in Indian driveway before car wash',
    afterSrc: '/images/car-wash.jpg',
    afterAlt: 'Clean SUV after doorstep car wash by Kall Services',
  },
];

export default function BeforeAfterPage() {
  return (
    <>
      <section className="bg-primary text-on-primary">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-20">
          <div className="max-w-3xl flex flex-col gap-5">
            <span className="font-label text-label-md uppercase text-secondary-light">
              Before &amp; After Transformations
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
              Before &amp; After Cleaning Results.
            </h1>
            <p className="font-body text-body-lg text-primary-tint text-pretty">
              Drag the slider or compare side-by-side photos to see how Kall Services restores homes, bathrooms, water tanks, windows, and solar panels.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
              <Link
                href="/pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary px-7 py-4 rounded font-label text-label-lg hover:opacity-90 transition-opacity"
              >
                <span>View Pricing</span>
              </Link>
              <a
                href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20a%20cleaning%20service."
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

      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-section">
        <BeforeAfterCompare items={COMPARISONS} />
      </section>
    </>
  );
}
