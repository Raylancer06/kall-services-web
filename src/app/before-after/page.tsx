import type { Metadata } from 'next';
import Link from 'next/link';
import { BeforeAfterCompare, type BeforeAfterItem } from '@/components/BeforeAfterCompare';
import { ScrollReveal } from '@/components/MotionEffects';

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
    beforeSrc: '/images/ba/house-before.png',
    beforeAlt: 'Messy living room before cleaning',
    afterSrc: '/images/ba/house-after.png',
    afterAlt: 'Spotless living-dining room after cleaning',
  },
  {
    id: 'bathroom',
    number: '02',
    title: 'Bathroom Cleaning',
    price: '₹599',
    summary:
      'Stubborn hard-water limescale and soap film removed from frameless glass, stone vanities, and chrome fixtures.',
    beforeSrc: '/images/ba/bathroom-before.png',
    beforeAlt: 'Dirty bathroom before cleaning',
    afterSrc: '/images/ba/bathroom-after.png',
    afterAlt: 'Spotless modern bathroom after cleaning',
  },
  {
    id: 'tank',
    number: '03',
    title: 'Water Tank Cleaning (1000L)',
    price: '₹999',
    summary:
      'Accumulated tank-bottom sludge, algae film, and mineral deposits extracted and sanitized with high-pressure gear.',
    beforeSrc: '/images/ba/tank-before.png',
    beforeAlt: 'Dirty water tank before cleaning',
    afterSrc: '/images/ba/tank-after.png',
    afterAlt: 'Spotless 1000L water tank after cleaning',
  },
  {
    id: 'glass',
    number: '04',
    title: 'Glass & Window Cleaning',
    price: 'On Quote',
    summary:
      'Rain-streaked, dusty architectural windows cleared to streak-free transparency inside and out.',
    beforeSrc: '/images/ba/glass-before.png',
    beforeAlt: 'Grimy glass windows before cleaning',
    afterSrc: '/images/ba/glass-after.png',
    afterAlt: 'Spotless windows after cleaning',
  },
  {
    id: 'solar',
    number: '05',
    title: 'Solar Panel Cleaning',
    price: '₹600',
    summary:
      'Dust and bird residue gently washed away with soft water-fed brushes for maximum sunlight exposure.',
    beforeSrc: '/images/ba/solar-before.png',
    beforeAlt: 'Solar panels before cleaning',
    afterSrc: '/images/ba/solar-after.png',
    afterAlt: 'Spotless solar panels after cleaning',
  },
  {
    id: 'car',
    number: '06',
    title: 'Car Wash at Doorstep',
    price: '₹299',
    summary:
      'Road dust, dried mud splashes, and dusty windshields transformed into a showroom-clean finish at your driveway.',
    beforeSrc: '/images/ba/car-before.png',
    beforeAlt: 'Mud-covered SUV before doorstep wash',
    afterSrc: '/images/ba/car-after.png',
    afterAlt: 'Glossy Tata SUV after cleaning',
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

      <ScrollReveal>
        <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-section">
          <BeforeAfterCompare items={COMPARISONS} />
        </section>
      </ScrollReveal>
    </>
  );
}
