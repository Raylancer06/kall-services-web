'use client';

import { useState } from 'react';

export interface BeforeAfterItem {
  id: string;
  number: string;
  title: string;
  price: string;
  summary: string;
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
}

export function BeforeAfterCompare({ items }: { items: BeforeAfterItem[] }) {
  const [sliderValues, setSliderValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(items.map((item) => [item.id, 50]))
  );

  function updateSlider(id: string, value: number) {
    setSliderValues((prev) => ({ ...prev, [id]: value }));
  }

  return (
    <div className="flex flex-col gap-12">
      {items.map((item) => {
        const position = sliderValues[item.id] ?? 50;
        const waText = encodeURIComponent(
          `Hi Kall Services, I saw your Before & After results and would like to book ${item.title} (${item.price}).`
        );

        return (
          <article
            key={item.id}
            className="bg-surface-container-lowest border border-outline-variant rounded-sm overflow-hidden"
          >
            <div className="p-6 sm:p-8 border-b border-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-3">
                  <span className="font-label text-label-md text-primary tabular-nums">
                    {item.number}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    {item.price}
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-on-surface">{item.title}</h2>
                <p className="font-body text-body-md text-on-surface-variant max-w-2xl">
                  {item.summary}
                </p>
              </div>
              <a
                href={`https://wa.me/919742714766?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white px-5 py-3 rounded font-label text-label-lg transition-colors shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>Book This Service</span>
              </a>
            </div>

            {/* Interactive Comparison Slider */}
            <div className="p-4 sm:p-8 bg-surface-container-low/40 flex flex-col gap-6">
              <div className="relative w-full h-[260px] sm:h-[400px] lg:h-[460px] rounded-sm overflow-hidden select-none border border-outline-variant">
                {/* After Image (Full Background) */}
                <img
                  src={item.afterSrc}
                  alt={item.afterAlt}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Before Image (Clipped by Slider) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                >
                  <img
                    src={item.beforeSrc}
                    alt={item.beforeAlt}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Divider Line */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)] pointer-events-none"
                  style={{ left: `${position}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-primary text-on-primary border-2 border-white flex items-center justify-center shadow-md">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      compare_arrows
                    </span>
                  </div>
                </div>

                {/* Labels */}
                <span className="absolute top-3 left-3 bg-[#102030]/85 text-white px-3 py-1 rounded-sm font-label text-label-sm uppercase">
                  Before Cleaning
                </span>
                <span className="absolute top-3 right-3 bg-primary text-on-primary px-3 py-1 rounded-sm font-label text-label-sm uppercase">
                  After Cleaning
                </span>

                {/* Range Input Overlay */}
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={position}
                  aria-label={`Slide to compare before and after ${item.title}`}
                  onChange={(e) => updateSlider(item.id, Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                />
              </div>

              {/* Side-by-Side Reference Thumbnails */}
              <div className="grid grid-cols-2 gap-4">
                <figure className="flex flex-col gap-1.5">
                  <img
                    src={item.beforeSrc}
                    alt={item.beforeAlt}
                    className="w-full h-28 sm:h-40 object-cover rounded-sm border border-outline-variant"
                  />
                  <figcaption className="font-label text-label-sm uppercase text-on-surface-variant">
                    Before Cleaning
                  </figcaption>
                </figure>
                <figure className="flex flex-col gap-1.5">
                  <img
                    src={item.afterSrc}
                    alt={item.afterAlt}
                    className="w-full h-28 sm:h-40 object-cover rounded-sm border border-primary"
                  />
                  <figcaption className="font-label text-label-sm uppercase text-primary">
                    After Kall Services
                  </figcaption>
                </figure>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
