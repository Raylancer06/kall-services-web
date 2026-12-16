'use client';

import Link from 'next/link';
import { useState } from 'react';

type Category = 'house' | 'bathroom' | 'glass' | 'tank' | 'solar' | 'car';

interface ShowcaseItem {
  id: Category;
  number: string;
  tabLabel: string;
  categoryLabel: string;
  title: string;
  summary: string;
  highlights: string[];
  href: string;
  src: string;
  alt: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'house',
    number: '01',
    tabLabel: 'House Cleaning',
    categoryLabel: 'Residential Interiors',
    title: 'Living Space Surface & Floor Care',
    summary:
      'Room-by-room detailing tailored to Indian marble, vitrified tile, teak furniture, and high-touch living areas.',
    highlights: [
      'Streak-free marble and stone floor mopping',
      'Dust-free woodwork, trims, and upholstery',
      'Sanitized switches, handles, and balcony glass',
    ],
    href: '/full-house-cleaning',
    src: '/images/full-house.jpg',
    alt: 'Full house living room detailing by uniformed Indian cleaning team',
  },
  {
    id: 'bathroom',
    number: '02',
    tabLabel: 'Bathroom Cleaning',
    categoryLabel: 'Sanitization & Descaling',
    title: 'Shower Enclosure & Stonework Detailing',
    summary:
      'Targeted mineral scale removal and pH-safe care for frameless glass, chrome fittings, and natural stone.',
    highlights: [
      'Hard-water spot removal on glass partitions',
      'Deep grout and ceramic tile sanitization',
      'Polished chrome, nickel, and stone vanities',
    ],
    href: '/bathroom-cleaning',
    src: '/images/bathroom-cleaning.jpg',
    alt: 'Indian cleaning specialist polishing a frameless glass shower enclosure',
  },
  {
    id: 'glass',
    number: '03',
    tabLabel: 'Glass Cleaning',
    categoryLabel: 'Architectural Glass',
    title: 'Floor-to-Ceiling Window Care',
    summary:
      'Precision squeegee work and track detailing that restores natural daylight across homes and storefronts.',
    highlights: [
      'Zero-streak interior and exterior panes',
      'Cleaned frames, sills, and sliding tracks',
      'Lint-free perimeter edge finishing',
    ],
    href: '/glass-cleaning',
    src: '/images/glass-cleaning.jpg',
    alt: 'Indian window cleaning technician squeegeeing tall architectural glass',
  },
  {
    id: 'tank',
    number: '04',
    tabLabel: 'Water Tank Cleaning',
    categoryLabel: 'Water Hygiene',
    title: 'High-Pressure Tank Interior Care',
    summary:
      'Complete dewatering, sludge extraction, and food-grade sanitization for overhead and underground tanks.',
    highlights: [
      'Full sediment and biofilm removal',
      'High-pressure wall and ceiling scrubbing',
      'Hygienic rinse and lid/seal inspection',
    ],
    href: '/water-tank-cleaning',
    src: '/images/water-tank.jpg',
    alt: 'Indian technician pressure-washing a rooftop overhead water storage tank',
  },
  {
    id: 'solar',
    number: '05',
    tabLabel: 'Solar Panel Cleaning',
    categoryLabel: 'Solar & Rooftop Care',
    title: 'Non-Abrasive Rooftop Array Care',
    summary:
      'Soft-bristle water-fed brush washing during cool hours to clear dust and bird residue safely.',
    highlights: [
      'Scratch-free anti-reflective glass care',
      'No harsh chemicals or abrasive pads',
      'Full frame and mounting edge rinsing',
    ],
    href: '/solar-panel-cleaning',
    src: '/images/solar-panel.jpg',
    alt: 'Indian technicians cleaning rooftop solar panels with soft water-fed brushes',
  },
  {
    id: 'car',
    number: '06',
    tabLabel: 'Car Wash',
    categoryLabel: 'Doorstep Care · ₹299',
    title: 'Doorstep Exterior & Interior Wash',
    summary:
      'Microfiber foam wash, wheel & tyre scrubbing, and interior dusting right at your apartment or home parking spot.',
    highlights: [
      'Scratch-safe microfiber wash & dry buff',
      'Wheel rims, arches & tyre cleaning',
      'Windshield, glass & dashboard wipe',
    ],
    href: '/car-wash',
    src: '/images/car-wash.jpg',
    alt: 'Indian car-care technician washing a car at an apartment driveway',
  },
];

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = SHOWCASE_ITEMS[activeIndex];

  function handlePrev() {
    setActiveIndex((prev) => (prev === 0 ? SHOWCASE_ITEMS.length - 1 : prev - 1));
  }

  function handleNext() {
    setActiveIndex((prev) => (prev === SHOWCASE_ITEMS.length - 1 ? 0 : prev + 1));
  }

  return (
    <section
      id="gallery"
      className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-section-lg"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-outline-variant">
        <div>
          <span className="font-label text-label-md uppercase text-primary block mb-2">
            Visual Showcase
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface text-balance">
            The Difference Is Visible.
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-label text-label-md text-on-surface-variant tabular-nums mr-2">
            {activeItem.number} / 0{SHOWCASE_ITEMS.length}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous showcase item"
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next showcase item"
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>

      {/* Featured Editorial Split Stage */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 border border-outline-variant rounded-sm overflow-hidden bg-surface-container-lowest">
        <div className="lg:col-span-7 relative bg-surface-container-low">
          <img
            src={activeItem.src}
            alt={activeItem.alt}
            className="w-full h-[230px] sm:h-[380px] lg:h-[500px] object-cover"
          />
          <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1.5 rounded-sm font-label text-label-md tabular-nums">
            {activeItem.number} — {activeItem.tabLabel}
          </div>
        </div>

        <div className="lg:col-span-5 bg-primary text-on-primary p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-5">
            <span className="font-label text-label-md uppercase text-secondary-light">
              {activeItem.categoryLabel}
            </span>
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
              {activeItem.title}
            </h3>
            <p className="font-body text-body-md text-primary-tint text-pretty">
              {activeItem.summary}
            </p>

            <ul className="pt-4 border-t border-primary-container flex flex-col gap-3">
              {activeItem.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5 font-body text-body-sm text-on-primary">
                  <span
                    className="material-symbols-outlined text-[18px] text-accent shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-primary-container flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <Link
              href={activeItem.href}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary px-5 py-3 rounded font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              <span>Explore {activeItem.tabLabel}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
            <a
              href="#book"
              className="text-center sm:text-left font-label text-label-lg text-secondary-light hover:underline py-1"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </div>

      {/* Interactive 5-Card Thumbnail Selector Strip (Swipeable on Mobile) */}
      <div
        className="mt-5 flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:pb-0"
        role="tablist"
        aria-label="Visual showcase categories"
      >
        {SHOWCASE_ITEMS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`group text-left rounded-sm border p-2.5 transition-colors flex flex-col gap-2 min-w-[148px] snap-start shrink-0 lg:min-w-0 ${
                isActive
                  ? 'border-primary bg-primary-tint'
                  : 'border-outline-variant bg-surface-container-lowest hover:border-primary'
              }`}
            >
              <div className="overflow-hidden rounded-sm w-full">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full aspect-[16/10] object-cover transition-transform duration-surface-enter group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 w-full">
                <span
                  className={`font-label text-label-md truncate ${
                    isActive ? 'text-on-primary-tint' : 'text-on-surface'
                  }`}
                >
                  {item.tabLabel}
                </span>
                <span
                  className={`font-label text-label-sm tabular-nums ${
                    isActive ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                >
                  {item.number}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
