'use client';

import Link from 'next/link';
import { useState } from 'react';

interface TabItem {
  id: string;
  label: string;
  title: string;
  price: string;
  summary: string;
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
}

const TABS: TabItem[] = [
  {
    id: 'house',
    label: 'Full House',
    title: 'Full House Cleaning',
    price: 'From ₹2,999 (1–4 BHK)',
    summary:
      'Dusty marble floors, smudged balcony glass, and dull furniture restored to a spotless, sunlit finish.',
    beforeSrc: '/images/before-house.jpg',
    beforeAlt: 'Dusty Indian living room before cleaning',
    afterSrc: '/images/full-house.jpg',
    afterAlt: 'Spotless Indian living room after Kall Services cleaning',
  },
  {
    id: 'bathroom',
    label: 'Bathroom',
    title: 'Bathroom Descaling',
    price: '₹599 / Bathroom',
    summary:
      'Hard-water limescale and cloudy soap film removed from frameless glass, stone vanities, and chrome taps.',
    beforeSrc: '/images/before-bathroom.jpg',
    beforeAlt: 'Bathroom shower glass with hard-water stains before cleaning',
    afterSrc: '/images/bathroom-cleaning.jpg',
    afterAlt: 'Polished frameless glass shower and stone vanity after cleaning',
  },
  {
    id: 'tank',
    label: 'Water Tank',
    title: 'Water Tank Cleaning (1000L)',
    price: '₹999 / 1000L',
    summary:
      'Accumulated sediment, algae film, and mineral deposits extracted and sanitized with high-pressure equipment.',
    beforeSrc: '/images/before-tank.jpg',
    beforeAlt: 'Rooftop water tank before cleaning',
    afterSrc: '/images/water-tank.jpg',
    afterAlt: 'Rooftop water tank cleaned and sanitized',
  },
  {
    id: 'car',
    label: 'Car Wash',
    title: 'Car Wash at Doorstep',
    price: '₹299 / Wash',
    summary:
      'Road dust, dried mud splashes, and dusty windshields transformed into a showroom-clean finish right at your parking.',
    beforeSrc: '/images/before-car-wash.jpg',
    beforeAlt: 'Dusty SUV in apartment driveway before wash',
    afterSrc: '/images/car-wash.jpg',
    afterAlt: 'Clean SUV after doorstep car wash',
  },
  {
    id: 'glass',
    label: 'Glass',
    title: 'Architectural Glass Cleaning',
    price: 'On Quote',
    summary:
      'Dried rain streaks and dust cleared from floor-to-ceiling sliding windows and frames for crystal-clear daylight.',
    beforeSrc: '/images/before-glass.jpg',
    beforeAlt: 'Rain-streaked floor-to-ceiling windows before cleaning',
    afterSrc: '/images/glass-cleaning.jpg',
    afterAlt: 'Crystal-clear sliding glass windows after cleaning',
  },
  {
    id: 'solar',
    label: 'Solar Panels',
    title: 'Solar Panel Cleaning',
    price: '₹600 Starting',
    summary:
      'Heavy rooftop dust, dried mud, and bird droppings gently washed away with soft water-fed brushes.',
    beforeSrc: '/images/before-solar.jpg',
    beforeAlt: 'Dusty rooftop solar panels before cleaning',
    afterSrc: '/images/solar-panel.jpg',
    afterAlt: 'Clean rooftop solar panels after soft-brush wash',
  },
];

export function HomeBeforeAfterTabs() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const [position, setPosition] = useState(50);

  const activeTab = TABS.find((t) => t.id === activeId) ?? TABS[0];
  const waText = encodeURIComponent(
    `Hi Kall Services, I saw your Before & After results and would like to book ${activeTab.title} (${activeTab.price}).`
  );

  return (
    <section
      id="gallery"
      className="bg-surface-container-low border-y border-outline-variant"
    >
      <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-section">
        {/* Header + Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-outline-variant">
          <div>
            <span className="font-label text-label-md uppercase text-primary block mb-2">
              Before &amp; After Transformations
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface text-balance">
              The Difference Is Visible.
            </h2>
          </div>

          <div
            className="flex overflow-x-auto gap-2 pb-1 lg:pb-0"
            role="tablist"
            aria-label="Before and after service tabs"
          >
            {TABS.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveId(tab.id);
                    setPosition(50);
                  }}
                  className={`px-4 py-2.5 rounded-sm font-label text-label-md whitespace-nowrap transition-colors shrink-0 ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Stage */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Interactive Slider (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="relative w-full h-[260px] sm:h-[380px] lg:h-[440px] rounded-sm overflow-hidden select-none border border-outline-variant touch-pan-y bg-surface-container-lowest">
              <img
                src={activeTab.afterSrc}
                alt={activeTab.afterAlt}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <img
                  src={activeTab.beforeSrc}
                  alt={activeTab.beforeAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] pointer-events-none"
                style={{ left: `${position}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-primary text-on-primary border-2 border-white flex items-center justify-center shadow-lg">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    compare_arrows
                  </span>
                </div>
              </div>

              <span className="absolute top-3 left-3 bg-[#102030]/90 text-white px-3 py-1 rounded-sm font-label text-label-sm uppercase">
                Before
              </span>
              <span className="absolute top-3 right-3 bg-primary text-on-primary px-3 py-1 rounded-sm font-label text-label-sm uppercase">
                After
              </span>

              <input
                type="range"
                min={0}
                max={100}
                value={position}
                aria-label={`Slide to compare before and after ${activeTab.title}`}
                onChange={(e) => setPosition(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPosition(100)}
                  className={`px-3 py-1.5 rounded-sm font-label text-label-sm border transition-colors ${
                    position >= 90
                      ? 'bg-[#102030] text-white border-[#102030]'
                      : 'bg-surface-container-lowest border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  Show Before
                </button>
                <button
                  type="button"
                  onClick={() => setPosition(50)}
                  className={`px-3 py-1.5 rounded-sm font-label text-label-sm border transition-colors ${
                    position > 10 && position < 90
                      ? 'bg-primary-tint text-on-primary-tint border-primary'
                      : 'bg-surface-container-lowest border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setPosition(0)}
                  className={`px-3 py-1.5 rounded-sm font-label text-label-sm border transition-colors ${
                    position <= 10
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-lowest border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  Show After
                </button>
              </div>
              <span className="font-body text-[12px] text-on-surface-variant">
                Drag slider to compare
              </span>
            </div>
          </div>

          {/* Detail & Side-by-Side Panel (5 cols) */}
          <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <span className="px-2.5 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm font-semibold">
                  {activeTab.price}
                </span>
                <Link
                  href="/before-after"
                  className="font-label text-label-sm text-primary hover:underline"
                >
                  Full Gallery →
                </Link>
              </div>
              <h3 className="font-headline text-headline-md text-on-surface">
                {activeTab.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {activeTab.summary}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <figure className="flex flex-col gap-1">
                  <img
                    src={activeTab.beforeSrc}
                    alt={activeTab.beforeAlt}
                    className="w-full h-24 sm:h-28 object-cover rounded-sm border border-outline-variant"
                  />
                  <figcaption className="font-label text-[11px] uppercase text-on-surface-variant">
                    Before
                  </figcaption>
                </figure>
                <figure className="flex flex-col gap-1">
                  <img
                    src={activeTab.afterSrc}
                    alt={activeTab.afterAlt}
                    className="w-full h-24 sm:h-28 object-cover rounded-sm border border-primary"
                  />
                  <figcaption className="font-label text-[11px] uppercase text-primary">
                    After
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="pt-4 border-t border-outline-variant flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/919742714766?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white px-5 py-3 rounded font-label text-label-lg transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>Book on WhatsApp</span>
              </a>
              <a
                href="#book"
                className="inline-flex items-center justify-center border border-primary text-primary px-5 py-3 rounded font-label text-label-lg hover:bg-primary-tint transition-colors"
              >
                Schedule
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
