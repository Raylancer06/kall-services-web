'use client';

import { FormEvent, useEffect, useState } from 'react';

interface Review {
  id: string;
  name: string;
  area: string;
  service: string;
  rating: number;
  comment: string;
  date: string;
}

const SERVICE_OPTIONS = [
  'Full House Cleaning',
  'Bathroom Cleaning',
  'Water Tank Cleaning',
  'Club House Cleaning',
  'Solar Panel Cleaning',
  'Car Wash at Doorstep',
  'Glass Cleaning',
];

const STARTER_TESTIMONIALS: Review[] = [
  {
    id: 't1',
    name: 'Rajesh Kulkarni',
    area: 'Yeshwantpur, Bengaluru',
    service: 'Full House Cleaning (3 BHK)',
    rating: 5,
    comment:
      'Booked the 3 BHK deep cleaning before shifting in. The team arrived on time with all machines, cleaned the kitchen chimney area and marble floors thoroughly, and finished within the promised window.',
    date: 'Recent Client',
  },
  {
    id: 't2',
    name: 'Sneha Nair',
    area: 'Malleswaram, Bengaluru',
    service: 'Bathroom & Glass Cleaning',
    rating: 5,
    comment:
      'Hard-water stains on our frameless shower glass were completely gone without scratching the glass. Very polite staff and transparent ₹599 per bathroom pricing.',
    date: 'Recent Client',
  },
  {
    id: 't3',
    name: 'Prashanth Gowda',
    area: 'Mathikere, Bengaluru',
    service: 'Water Tank Cleaning (1000L)',
    rating: 5,
    comment:
      'They drained our overhead 1000L tank, vacuumed all the settled mud, scrubbed the walls with pressure washer, and sanitized it cleanly. Easy WhatsApp booking.',
    date: 'Recent Client',
  },
  {
    id: 't4',
    name: 'Anitha Reddy',
    area: 'Rajajinagar, Bengaluru',
    service: 'Car Wash at Doorstep',
    rating: 5,
    comment:
      'Super convenient doorstep car wash at ₹299. Didn’t have to drive out on Sunday—windshield, alloy wheels, and interior mats were spotless in 30 minutes.',
    date: 'Recent Client',
  },
];

const STORAGE_KEY = 'kall_services_reviews_v1';

export function ReviewsSection() {
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const [name, setName] = useState('');
  const [area, setArea] = useState('Yeshwantpur, Bengaluru');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setUserReviews(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const newReview: Review = {
      id: String(Date.now()),
      name: name.trim(),
      area: area.trim() || 'Bengaluru',
      service,
      rating,
      comment: comment.trim(),
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updated = [newReview, ...userReviews];
    setUserReviews(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }

    setName('');
    setComment('');
    setRating(5);
    setSubmitted(true);
  }

  const allReviews = [...userReviews, ...STARTER_TESTIMONIALS];

  return (
    <section
      id="reviews"
      className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-section border-t border-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-outline-variant">
        <div>
          <span className="font-label text-label-md uppercase text-primary block mb-2">
            Client Testimonials &amp; Reviews
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface text-balance">
            Trusted by Homes Across Bengaluru.
          </h2>
        </div>
        <a
          href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20here%20is%20my%20feedback%20on%20your%20cleaning%20service%3A"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-[#128C7E] hover:underline shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            chat
          </span>
          <span>Send Feedback on WhatsApp</span>
        </a>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Testimonials Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {allReviews.map((rev) => {
            const initials = rev.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)
              .toUpperCase();

            return (
              <article
                key={rev.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-sm p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${rev.rating} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((s) => (
                        <span
                          key={s}
                          className={`material-symbols-outlined text-[18px] ${
                            s <= rev.rating ? 'text-accent' : 'text-outline-variant'
                          }`}
                          style={{ fontVariationSettings: "'FILL' 1" }}
                          aria-hidden="true"
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <span className="font-label text-[11px] text-on-surface-variant">
                      {rev.date}
                    </span>
                  </div>

                  <p className="font-body text-body-sm text-on-surface text-pretty leading-relaxed">
                    “{rev.comment}”
                  </p>
                </div>

                <footer className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p className="font-title text-title-md text-on-surface truncate">
                        {rev.name}
                      </p>
                      <p className="font-body text-[12px] text-on-surface-variant truncate">
                        {rev.area}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-[11px] shrink-0">
                    {rev.service}
                  </span>
                </footer>
              </article>
            );
          })}
        </div>

        {/* Right: Interactive Leave a Review Form */}
        <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-sm p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <span className="font-label text-label-md uppercase text-primary block mb-1">
              Share Your Experience
            </span>
            <h3 className="font-headline text-headline-md text-on-surface">
              Leave a Review
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Booked a cleaning with Kall Services? Rate our team below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Your Rating</span>
              <div className="flex items-center gap-1" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`${star} star${star > 1 ? 's' : ''}`}
                    className="p-1 rounded hover:bg-surface-container-low transition-colors"
                  >
                    <span
                      className={`material-symbols-outlined text-[26px] ${
                        star <= rating ? 'text-accent' : 'text-outline-variant'
                      }`}
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                  </button>
                ))}
                <span className="ml-2 font-label text-label-md text-on-surface-variant tabular-nums">
                  {rating} / 5
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Your Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Locality</span>
                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="Yeshwantpur, Bengaluru"
                  className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Service Used</span>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Your Review</span>
              <textarea
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us about punctuality, equipment, and cleaning quality..."
                className="w-full rounded border border-outline-variant bg-surface px-3.5 py-2.5 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded font-label text-label-lg hover:bg-primary-container transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                rate_review
              </span>
              <span>Submit Review</span>
            </button>

            {submitted && (
              <p className="font-body text-body-sm text-primary font-medium">
                Thank you! Your review has been added.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
