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

const STORAGE_KEY = 'kall_services_reviews_v1';

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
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
          setReviews(parsed);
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

    const updated = [newReview, ...reviews];
    setReviews(updated);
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

  return (
    <section
      id="reviews"
      className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-section border-t border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Review Submission Form */}
        <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-sm p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <span className="font-label text-label-md uppercase text-primary block mb-2">
              Client Reviews
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Leave a Review
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant mt-2">
              Booked a cleaning with Kall Services? Share your experience to help neighbours in Yeshwantpur &amp; Bengaluru.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">Your Rating</span>
              <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Rating">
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
                Thank you for sharing your review with Kall Services!
              </p>
            )}
          </form>
        </div>

        {/* Right: Reviews Display */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-outline-variant">
            <div>
              <span className="font-label text-label-md uppercase text-primary block mb-1">
                Verified Customer Feedback
              </span>
              <h3 className="font-headline text-headline-md text-on-surface">
                Recent Reviews ({reviews.length})
              </h3>
            </div>
            <a
              href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20here%20is%20my%20feedback%20on%20your%20cleaning%20service%3A"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-label text-label-md text-[#128C7E] hover:underline"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chat
              </span>
              <span>Share Feedback on WhatsApp</span>
            </a>
          </div>

          {reviews.length === 0 ? (
            <div className="bg-surface-container-low border border-outline-variant rounded-sm p-8 flex flex-col gap-3">
              <span className="material-symbols-outlined text-[32px] text-primary" aria-hidden="true">
                reviews
              </span>
              <h4 className="font-title text-title-lg text-on-surface">
                Be the First to Review Kall Services
              </h4>
              <p className="font-body text-body-md text-on-surface-variant max-w-lg">
                We never publish fake reviews. After your home, bathroom, water tank, solar panel, or doorstep car wash visit, use the form here to rate our team and share your honest experience.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="bg-surface-container-lowest border border-outline-variant rounded-sm p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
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
                      <span className="font-label text-label-sm text-on-surface-variant">
                        {rev.date}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface text-pretty">
                      “{rev.comment}”
                    </p>
                  </div>

                  <footer className="pt-3 border-t border-outline-variant flex items-center justify-between gap-2">
                    <div>
                      <p className="font-title text-title-md text-on-surface">{rev.name}</p>
                      <p className="font-body text-[12px] text-on-surface-variant">{rev.area}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm">
                      {rev.service}
                    </span>
                  </footer>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
