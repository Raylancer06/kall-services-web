'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

interface ServiceCard {
  number: string;
  tag: string;
  title: string;
  price: string;
  unit: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
  href: string;
}

const SERVICE_CARDS: ServiceCard[] = [
  {
    number: '01',
    tag: '1–4 BHK Homes',
    title: 'Full House Cleaning',
    price: '₹2,999 – ₹5,999',
    unit: '1 / 2 / 3 / 4 BHK',
    description:
      'Complete room-by-room deep cleaning for living areas, kitchens, bedrooms, balconies, and marble/tile floors.',
    highlights: ['1 BHK ₹2,999 · 2 BHK ₹3,999', '3 BHK ₹4,999 · 4 BHK ₹5,999'],
    image: '/images/full-house.jpg',
    alt: 'Uniformed Indian cleaning team detailing a modern living room',
    href: '/full-house-cleaning',
  },
  {
    number: '02',
    tag: 'Water Hygiene',
    title: 'Water Tank Cleaning',
    price: '₹999',
    unit: '1000 Litre Tank',
    description:
      'Complete draining, sludge extraction, high-pressure wall scrubbing, and food-grade tank sanitization.',
    highlights: ['Mechanical dewatering', 'Food-grade sanitization'],
    image: '/images/water-tank.jpg',
    alt: 'Indian technician pressure-washing a rooftop water tank',
    href: '/water-tank-cleaning',
  },
  {
    number: '03',
    tag: 'Deep Sanitization',
    title: 'Bathroom Cleaning',
    price: '₹599',
    unit: 'Per Bathroom',
    description:
      'Targeted hard-water descaling and sanitization for shower glass, tiles, grout, chrome taps, and stone vanities.',
    highlights: ['Hard-water stain removal', 'pH-safe stone & glass care'],
    image: '/images/bathroom-cleaning.jpg',
    alt: 'Indian cleaning specialist polishing a frameless glass shower',
    href: '/bathroom-cleaning',
  },
  {
    number: '04',
    tag: 'Doorstep Care',
    title: 'Car Wash at Doorstep',
    price: '₹299',
    unit: 'Per Wash',
    description:
      'Scratch-safe exterior microfiber foam wash, wheel & tyre scrubbing, glass wipe, and interior dusting at your parking.',
    highlights: ['At your home parking spot', 'Exterior + interior dusting'],
    image: '/images/car-wash.jpg',
    alt: 'Indian technician washing a car at an apartment driveway',
    href: '/car-wash',
  },
  {
    number: '05',
    tag: 'Solar & Rooftop',
    title: 'Solar Panel Cleaning',
    price: '₹600',
    unit: 'Starting Package',
    description:
      'Non-abrasive rooftop photovoltaic panel washing with soft water-fed brushes to restore sunlight efficiency.',
    highlights: ['Soft-bristle water-fed brush', 'Zero harsh chemicals'],
    image: '/images/solar-panel.jpg',
    alt: 'Indian technicians cleaning rooftop solar panels',
    href: '/solar-panel-cleaning',
  },
  {
    number: '06',
    tag: 'Community Spaces',
    title: 'Club House Cleaning',
    price: '₹899',
    unit: 'Per Session',
    description:
      'Thorough cleaning and sanitization for apartment club houses, lounges, indoor games rooms, and common halls.',
    highlights: ['Floor scrubbing & glass wipe', 'Common washroom sanitization'],
    image: '/images/brand-interior.jpg',
    alt: 'Spotless modern residential lounge and glass doors',
    href: '/pricing',
  },
  {
    number: '07',
    tag: 'Architectural Glass',
    title: 'Glass Cleaning',
    price: 'On Quote',
    unit: 'Residential & Commercial',
    description:
      'Streak-free interior and exterior window, sliding door, skylight, and commercial storefront cleaning.',
    highlights: ['Precision squeegee pass', 'Frames, sills & tracks'],
    image: '/images/glass-cleaning.jpg',
    alt: 'Indian window technician squeegeeing floor-to-ceiling glass',
    href: '/glass-cleaning',
  },
];

export function ServicesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  // Smooth, slow automatic horizontal movement
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || paused) return;

    let rafId = 0;
    let lastTime = performance.now();

    function step(now: number) {
      const track = trackRef.current;
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      if (track) {
        // ~28 px per second for calm, readable slow movement
        track.scrollLeft += (28 * dt) / 1000;
        const halfWidth = track.scrollWidth / 2;
        if (track.scrollLeft >= halfWidth) {
          track.scrollLeft -= halfWidth;
        }
      }
      rafId = requestAnimationFrame(step);
    }

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  function scrollByCard(direction: 'prev' | 'next') {
    const track = trackRef.current;
    if (!track) return;
    const cardWidth = 390;
    track.scrollBy({
      left: direction === 'next' ? cardWidth : -cardWidth,
      behavior: 'smooth',
    });
  }

  return (
    <section
      id="services"
      className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-section"
    >
      {/* Header + Carousel Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-outline-variant">
        <div>
          <span className="font-label text-label-md uppercase text-primary block mb-2">
            Our Services &amp; Transparent Pricing
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface text-balance">
            Cleaning Services Built Around Your Space.
          </h2>
        </div>

        <div className="flex items-center justify-between lg:justify-end gap-3">
          <Link
            href="/pricing"
            className="font-label text-label-lg text-primary hover:underline mr-2"
          >
            View All Prices →
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              aria-label="Previous services"
              className="inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              aria-label="Next services"
              className="inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:border-primary hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Auto-Moving Carousel Track (pauses on hover/touch) */}
      <div
        ref={trackRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        className="mt-8 flex overflow-x-auto gap-5 lg:gap-6 pb-4"
        style={{ scrollbarWidth: 'thin' }}
      >
        {[...SERVICE_CARDS, ...SERVICE_CARDS].map((card, idx) => {
          const waText = encodeURIComponent(
            `Hi Kall Services, I would like to book ${card.title} (${card.price}).`
          );
          return (
            <article
              key={`${card.number}-${idx}`}
              className="shrink-0 w-[84vw] sm:w-[360px] lg:w-[385px] bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors rounded-sm overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.alt}
                    className="w-full h-[210px] object-cover transition-transform duration-surface-enter group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-primary text-on-primary px-2.5 py-1 rounded-sm font-label text-label-sm tabular-nums">
                    {card.number} — {card.tag}
                  </span>
                  <span className="absolute bottom-3 right-3 bg-surface-container-lowest/95 text-primary border border-outline-variant px-3 py-1 rounded-sm font-display text-[15px] font-bold tabular-nums">
                    {card.price}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex flex-col gap-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-headline text-title-lg text-on-surface">{card.title}</h3>
                    <span className="font-label text-label-sm text-on-surface-variant shrink-0">
                      {card.unit}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    {card.description}
                  </p>
                  <ul className="pt-2 border-t border-outline-variant flex flex-col gap-1.5">
                    {card.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 font-label text-label-sm text-on-surface"
                      >
                        <span
                          className="material-symbols-outlined text-[16px] text-primary shrink-0"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-5 sm:px-6 py-4 border-t border-outline-variant bg-surface-container-low/50 flex items-center gap-2.5">
                <a
                  href={`https://wa.me/919742714766?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#128C7E] hover:bg-[#075E54] text-white px-4 py-2.5 rounded font-label text-label-md transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    chat
                  </span>
                  <span>Book on WhatsApp</span>
                </a>
                <Link
                  href={card.href}
                  className="inline-flex items-center justify-center border border-outline-variant bg-surface-container-lowest hover:border-primary text-on-surface px-3.5 py-2.5 rounded font-label text-label-md transition-colors"
                >
                  Details
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
