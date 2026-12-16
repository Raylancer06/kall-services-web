import Link from 'next/link';
import { HomeBeforeAfterTabs } from '@/components/HomeBeforeAfterTabs';
import { ParallaxBox, ScrollReveal } from '@/components/MotionEffects';
import { QuoteForm } from '@/components/QuoteForm';
import { ReviewsSection } from '@/components/ReviewsSection';
import { ServicesCarousel } from '@/components/ServicesCarousel';

export default function HomePage() {
  return (
    <>
      {/* SECTION 01 — HERO */}
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 pt-5 pb-12 lg:pt-14 lg:pb-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col gap-5 lg:gap-6">
            <div className="flex items-center gap-3 border-l-2 border-primary pl-3">
              <span className="font-label text-label-md uppercase text-primary">
                Yeshwantpur, Bengaluru · Homes, Tanks, Glass, Solar &amp; Car Wash
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Clean Spaces. Better Living.
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Professional cleaning services across Yeshwantpur &amp; Bengaluru—from 1–4 BHK homes and bathrooms to water tanks, solar panels, and doorstep car washes.
            </p>

            <div className="flex flex-col gap-3 pt-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <a
                  href="#book"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-primary text-on-primary px-7 py-3.5 sm:py-4 rounded font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    calendar_month
                  </span>
                  <span>Book an Appointment</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
                <a
                  href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20a%20cleaning%20service."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white px-6 py-3.5 sm:py-4 rounded font-label text-label-lg transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075E54]"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    chat
                  </span>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
                <span>
                  Starting ₹299 Car Wash · ₹599 Bathroom · ₹2,999 Full House · Call{' '}
                  <a href="tel:+919742714766" className="text-primary font-medium hover:underline">
                    +91 97427 14766
                  </a>
                </span>
              </p>
            </div>

            <div className="mt-4 pt-5 border-t border-outline-variant grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-md text-on-surface">1–4 BHK Homes</span>
                <span className="font-body text-body-sm text-on-surface-variant">From ₹2,999</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-md text-on-surface">Water Tanks</span>
                <span className="font-body text-body-sm text-on-surface-variant">₹999 / 1000L</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-md text-on-surface">Solar &amp; Glass</span>
                <span className="font-body text-body-sm text-on-surface-variant">From ₹600</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-label text-label-md text-on-surface">Doorstep Car</span>
                <span className="font-body text-body-sm text-on-surface-variant">₹299 / Wash</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <ParallaxBox speed={0.08}>
              <div className="relative bg-primary p-2 sm:p-3 rounded-sm">
                <img
                  src="/images/hero-living.jpg"
                  alt="Kall Services cleaning specialist detailing a sunlit modern Indian living room"
                  className="w-full aspect-[4/3] sm:aspect-[4/5] object-cover rounded-sm"
                />
              </div>
            </ParallaxBox>
          </div>
        </div>
      </section>

      {/* SECTION 02 — SERVICES & PRICING CAROUSEL */}
      <ScrollReveal>
        <ServicesCarousel />
      </ScrollReveal>

      {/* SECTION 03 — TABBED BEFORE & AFTER TRANSFORMATIONS */}
      <ScrollReveal>
        <HomeBeforeAfterTabs />
      </ScrollReveal>

      {/* SECTION 04 — WHY KALL SERVICES + HOW IT WORKS */}
      <ScrollReveal>
        <section className="bg-surface-container-lowest border-b border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-label-md uppercase text-primary">
                Why Kall Services
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                One Equipped Team. Clear Arrival Windows.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Based in Yeshwantpur, Bengaluru, we bring commercial-grade vacuums, microfiber kits, descalers, tank pumps, and soft solar brushes directly to your doorstep.
              </p>
              <div className="pt-2">
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
                >
                  <span>See Full Price List</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-surface-container-low border border-outline-variant p-5 rounded-sm flex flex-col gap-2">
                <span className="font-display text-headline-lg text-primary tabular-nums">01</span>
                <h3 className="font-title text-title-md text-on-surface">Pick Your Service</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Choose Full House (1–4 BHK), Bathroom, Water Tank, Solar, or Car Wash.
                </p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant p-5 rounded-sm flex flex-col gap-2">
                <span className="font-display text-headline-lg text-primary tabular-nums">02</span>
                <h3 className="font-title text-title-md text-on-surface">Confirm Your Slot</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Select a morning, midday, or afternoon window online or via WhatsApp.
                </p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant p-5 rounded-sm flex flex-col gap-2">
                <span className="font-display text-headline-lg text-primary tabular-nums">03</span>
                <h3 className="font-title text-title-md text-on-surface">Spotless Handover</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Our uniformed team finishes with a final walkthrough before wrap-up.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* SECTION 05 — ABOUT THE TEAM */}
      <ScrollReveal>
      <section id="about" className="bg-surface-container-low">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <ParallaxBox speed={0.06}>
                <img
                  src="/images/about-team.jpg"
                  alt="Kall Services property-care team with organized commercial equipment"
                  className="w-full aspect-[4/3] object-cover rounded-sm"
                />
              </ParallaxBox>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="font-label text-label-md uppercase text-primary">
                About Kall Services
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface text-balance">
                Every Space Deserves a Fresh Start.
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Kall Services was built around a straightforward idea: property care should be thorough, punctual, and handled by people who take pride in the details you notice every day.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Whether maintaining a family home, sanitizing water storage, washing your car at your doorstep, or keeping rooftop solar panels clear, we bring one consistent standard to every address.
              </p>
            </div>
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* SECTION 06 — DUAL MARQUEE TESTIMONIALS (20+ REVIEWS) */}
      <ScrollReveal>
        <ReviewsSection />
      </ScrollReveal>

      {/* SECTION 07 — APPOINTMENT BOOKING & WHATSAPP */}
      <ScrollReveal>
      <section id="book" className="bg-surface-container-low border-t border-outline-variant">
        <div
          id="quote"
          className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-section"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="font-label text-label-md uppercase text-primary">
                Book Online or on WhatsApp
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface text-balance">
                Schedule Your Cleaning Appointment.
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                Select your services, preferred date, and arrival window in under a minute—or send your details straight to our WhatsApp desk.
              </p>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-sm p-5 flex flex-col gap-3">
                <span className="font-label text-label-md uppercase text-primary">
                  Direct Contact &amp; Location
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Based in <strong className="text-on-surface font-medium">Yeshwantpur, Bengaluru</strong>. Call us at{' '}
                  <a href="tel:+919742714766" className="text-primary font-medium hover:underline">
                    +91 97427 14766
                  </a>{' '}
                  or message us on WhatsApp for quick scheduling.
                </p>
                <a
                  href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20a%20cleaning%20appointment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white px-5 py-3 rounded font-label text-label-lg transition-colors w-fit"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    chat
                  </span>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-sm p-6 sm:p-8 lg:p-10">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
      </ScrollReveal>
    </>
  );
}
