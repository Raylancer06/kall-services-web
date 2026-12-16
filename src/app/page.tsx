import Link from 'next/link';
import { GallerySection } from '@/components/GallerySection';
import { QuoteForm } from '@/components/QuoteForm';
import { ReviewsSection } from '@/components/ReviewsSection';

export default function HomePage() {
  return (
    <>
      {/* SECTION 02 — HERO */}
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 pt-5 pb-12 lg:pt-16 lg:pb-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col gap-5 lg:gap-6 lg:pb-6">
            <div className="flex items-center gap-3 border-l-2 border-primary pl-3">
              <span className="font-label text-label-md uppercase text-primary">
                Yeshwantpur, Bengaluru · Residential, Commercial &amp; Solar Care
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Clean Spaces. Better Living.
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              Professional cleaning solutions for Indian homes, offices, water tanks, architectural glass, and rooftop solar installations. Book your slot online or chat directly on WhatsApp.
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
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    chat
                  </span>
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-secondary" aria-hidden="true" />
                <span>Morning, midday &amp; afternoon arrival slots · Direct WhatsApp coordination</span>
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-outline-variant grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">Interiors</span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Homes &amp; Bathrooms
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">Water Hygiene</span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Storage Tanks
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">Architecture</span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Glass &amp; Facades
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">Energy</span>
                <span className="font-body text-body-sm text-on-surface-variant">
                  Solar Panels
                </span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative bg-primary p-2 sm:p-3 rounded-sm">
              <img
                src="/images/hero-living.jpg"
                alt="Kallservices cleaning specialist detailing a sunlit modern living room"
                className="w-full aspect-[4/3] sm:aspect-[4/5] object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03 — BRAND INTRODUCTION */}
      <section className="bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4">
              <img
                src="/images/brand-interior.jpg"
                alt="Spotless modern residential interior with natural light and clean glass doors"
                className="w-full aspect-[3/4] object-cover rounded-sm"
              />
            </div>
            <div className="lg:col-span-7 lg:col-start-6 flex flex-col gap-8">
              <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface text-balance">
                More Than Cleaning. A Better Standard of Care.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-outline-variant pt-8">
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Kall Services delivers structured, dependable property care across residential homes and commercial buildings. From daily living spaces to specialized technical installations, every visit follows a clear standard.
                </p>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  We match trained specialists with the right tools for each surface—whether delicate architectural glass, residential interiors, water storage tanks, or rooftop solar arrays.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — OUR SERVICES */}
      <section
        id="services"
        className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section-lg"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-outline-variant">
          <div className="lg:col-span-7">
            <span className="font-label text-label-md uppercase text-primary block mb-3">
              Our Services
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface text-balance">
              One Team. Six Ways to Make Your Space Better.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col lg:items-end gap-4">
            <p className="font-body text-body-md text-on-surface-variant text-pretty lg:text-right max-w-md">
              Dedicated specialists and surface-specific equipment for every part of your property, indoors and out.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link href="/full-house-cleaning" className="px-3 py-1 rounded-sm bg-surface-container-low border border-outline-variant font-label text-label-sm text-on-surface hover:border-primary hover:text-primary transition-colors">
                01 House
              </Link>
              <Link href="/water-tank-cleaning" className="px-3 py-1 rounded-sm bg-surface-container-low border border-outline-variant font-label text-label-sm text-on-surface hover:border-primary hover:text-primary transition-colors">
                02 Water Tank
              </Link>
              <Link href="/bathroom-cleaning" className="px-3 py-1 rounded-sm bg-surface-container-low border border-outline-variant font-label text-label-sm text-on-surface hover:border-primary hover:text-primary transition-colors">
                03 Bathroom
              </Link>
              <Link href="/glass-cleaning" className="px-3 py-1 rounded-sm bg-surface-container-low border border-outline-variant font-label text-label-sm text-on-surface hover:border-primary hover:text-primary transition-colors">
                04 Glass
              </Link>
              <Link href="/solar-panel-cleaning" className="px-3 py-1 rounded-sm bg-surface-container-low border border-outline-variant font-label text-label-sm text-on-surface hover:border-primary hover:text-primary transition-colors">
                05 Solar
              </Link>
              <Link href="/car-wash" className="px-3 py-1 rounded-sm bg-surface-container-low border border-outline-variant font-label text-label-sm text-on-surface hover:border-primary hover:text-primary transition-colors">
                06 Car Wash
              </Link>
            </div>
          </div>
        </div>

        {/* Asymmetric Row 1: 7 cols Full House + 5 cols Water Tank */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pt-10">
          <article className="lg:col-span-7 flex flex-col justify-between bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors rounded-sm overflow-hidden group">
            <div>
              <div className="relative overflow-hidden">
                <img
                  src="/images/full-house.jpg"
                  alt="Uniformed Kallservices team vacuuming and detailing a modern living space"
                  className="w-full h-[280px] sm:h-[340px] object-cover transition-transform duration-surface-enter group-hover:scale-[1.02]"
                />
                <span className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 rounded-sm font-label text-label-md tabular-nums">
                  01 — Residential
                </span>
              </div>
              <div className="p-6 sm:p-8 flex flex-col gap-3">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Full House Cleaning
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Complete room-by-room cleaning for living areas, kitchens, bedrooms, balconies, and high-touch surfaces.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-2.5 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    Living &amp; Dining
                  </span>
                  <span className="px-2.5 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    Kitchen Degreasing
                  </span>
                  <span className="px-2.5 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    Floor Care
                  </span>
                </div>
              </div>
            </div>
            <div className="px-6 sm:px-8 py-4 border-t border-outline-variant bg-surface-container-low/50 flex items-center justify-between">
              <Link
                href="/full-house-cleaning"
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
              >
                <span>Explore Service</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <a href="#quote" className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors">
                Get Quote
              </a>
            </div>
          </article>

          <article className="lg:col-span-5 flex flex-col justify-between bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors rounded-sm overflow-hidden group">
            <div>
              <div className="relative overflow-hidden">
                <img
                  src="/images/water-tank.jpg"
                  alt="Technician cleaning a rooftop water storage tank with specialized equipment"
                  className="w-full h-[280px] sm:h-[340px] object-cover transition-transform duration-surface-enter group-hover:scale-[1.02]"
                />
                <span className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 rounded-sm font-label text-label-md tabular-nums">
                  02 — Water Hygiene
                </span>
              </div>
              <div className="p-6 sm:p-8 flex flex-col gap-3">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Water Tank Cleaning
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Thorough draining, sediment removal, high-pressure scrubbing, and sanitization for overhead and underground tanks.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-2.5 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    Sludge Extraction
                  </span>
                  <span className="px-2.5 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    Food-Grade Sanitization
                  </span>
                </div>
              </div>
            </div>
            <div className="px-6 sm:px-8 py-4 border-t border-outline-variant bg-surface-container-low/50 flex items-center justify-between">
              <Link
                href="/water-tank-cleaning"
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
              >
                <span>Explore Service</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <a href="#quote" className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors">
                Get Quote
              </a>
            </div>
          </article>
        </div>

        {/* Asymmetric Row 2: 5 cols Bathroom + 7 cols Glass */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pt-6 lg:pt-8">
          <article className="lg:col-span-5 flex flex-col justify-between bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors rounded-sm overflow-hidden group">
            <div>
              <div className="relative overflow-hidden">
                <img
                  src="/images/bathroom-cleaning.jpg"
                  alt="Cleaning specialist polishing a frameless glass shower in a modern bathroom"
                  className="w-full h-[280px] sm:h-[340px] object-cover transition-transform duration-surface-enter group-hover:scale-[1.02]"
                />
                <span className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 rounded-sm font-label text-label-md tabular-nums">
                  03 — Sanitization
                </span>
              </div>
              <div className="p-6 sm:p-8 flex flex-col gap-3">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Bathroom Cleaning
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Targeted descaling and deep sanitization for tiles, grout, frameless glass enclosures, and stone fixtures.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-2.5 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    Hard-Water Descaling
                  </span>
                  <span className="px-2.5 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    Grout &amp; Stone Care
                  </span>
                </div>
              </div>
            </div>
            <div className="px-6 sm:px-8 py-4 border-t border-outline-variant bg-surface-container-low/50 flex items-center justify-between">
              <Link
                href="/bathroom-cleaning"
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
              >
                <span>Explore Service</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <a href="#quote" className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors">
                Get Quote
              </a>
            </div>
          </article>

          <article className="lg:col-span-7 flex flex-col justify-between bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors rounded-sm overflow-hidden group">
            <div>
              <div className="relative overflow-hidden">
                <img
                  src="/images/glass-cleaning.jpg"
                  alt="Window cleaning technician using a commercial squeegee on tall architectural glass"
                  className="w-full h-[280px] sm:h-[340px] object-cover transition-transform duration-surface-enter group-hover:scale-[1.02]"
                />
                <span className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 rounded-sm font-label text-label-md tabular-nums">
                  04 — Architectural Glass
                </span>
              </div>
              <div className="p-6 sm:p-8 flex flex-col gap-3">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Glass Cleaning
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Streak-free interior and exterior window, partition, skylight, and storefront care for homes and commercial spaces.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-2.5 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    Precision Squeegee
                  </span>
                  <span className="px-2.5 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    Frames &amp; Tracks
                  </span>
                  <span className="px-2.5 py-1 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm">
                    Commercial Facades
                  </span>
                </div>
              </div>
            </div>
            <div className="px-6 sm:px-8 py-4 border-t border-outline-variant bg-surface-container-low/50 flex items-center justify-between">
              <Link
                href="/glass-cleaning"
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
              >
                <span>Explore Service</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <a href="#quote" className="font-label text-label-md text-on-surface-variant hover:text-primary transition-colors">
                Get Quote
              </a>
            </div>
          </article>
        </div>

        {/* Distinctive Feature Band: 05 Solar Panel Cleaning */}
        <article className="mt-6 lg:mt-8 bg-primary text-on-primary rounded-sm overflow-hidden border border-primary">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col gap-5">
              <span className="font-label text-label-md uppercase text-secondary-light tabular-nums">
                05 — Solar &amp; Rooftop Care
              </span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
                Solar Panel Cleaning
              </h3>
              <p className="font-body text-body-md text-primary-tint text-pretty">
                Beyond indoor spaces, Kall Services maintains rooftop solar installations using soft-bristle, non-abrasive equipment to clear dust and residue safely.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-sm bg-primary-container text-primary-tint font-label text-label-sm">
                  Soft-Bristle Wash
                </span>
                <span className="px-2.5 py-1 rounded-sm bg-primary-container text-primary-tint font-label text-label-sm">
                  Cool-Hour Service
                </span>
                <span className="px-2.5 py-1 rounded-sm bg-primary-container text-primary-tint font-label text-label-sm">
                  Starting ₹600
                </span>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/solar-panel-cleaning"
                  className="inline-flex items-center gap-2 bg-secondary text-on-secondary px-5 py-3 rounded font-label text-label-lg hover:opacity-90 transition-opacity"
                >
                  <span>Explore Service</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <a href="#book" className="font-label text-label-lg text-secondary-light hover:underline">
                  Book Now
                </a>
              </div>
            </div>
            <div className="lg:col-span-7 h-full">
              <img
                src="/images/solar-panel.jpg"
                alt="Technicians cleaning rooftop solar panels with a soft water-fed pole in clear daylight"
                className="w-full h-full min-h-[280px] aspect-[16/9] object-cover"
              />
            </div>
          </div>
        </article>

        {/* Service 06: Car Wash at Doorstep */}
        <article className="mt-6 lg:mt-8 bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors rounded-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 h-full">
              <img
                src="/images/car-wash.jpg"
                alt="Kall Services technician washing a car at an Indian apartment driveway"
                className="w-full h-full min-h-[260px] aspect-[16/10] object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="font-label text-label-md uppercase text-primary tabular-nums">
                  06 — Doorstep Care
                </span>
                <span className="px-2.5 py-0.5 rounded-sm bg-primary-tint text-on-primary-tint font-label text-label-sm font-semibold">
                  ₹299 / Wash
                </span>
              </div>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Car Wash at Doorstep
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Scratch-safe exterior microfiber wash, wheel &amp; tyre cleaning, windshield wiping, and interior dusting right at your apartment or home parking spot.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/car-wash"
                  className="inline-flex items-center gap-2 bg-primary text-on-primary px-5 py-3 rounded font-label text-label-lg hover:bg-primary-container transition-colors"
                >
                  <span>Explore Service</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link href="/pricing" className="font-label text-label-lg text-primary hover:underline">
                  View All Prices
                </Link>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* SECTION 05 — WHY KALLSERVICES */}
      <section className="border-t border-outline-variant bg-surface-container-lowest">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 flex flex-col gap-4">
              <span className="font-label text-label-md uppercase text-primary">
                Why Kall Services
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Professional Care. Attention to Every Detail.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Consistent property care relies on preparation, the right tools, and clear communication from quote to completion.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-t border-outline-variant sm:border-t-0">
              <div className="p-6 sm:p-8 border-b border-outline-variant sm:border-r flex flex-col gap-3">
                <span className="font-label text-label-md text-primary">01</span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Professional Cleaning Team
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Uniformed, trained specialists who treat residential homes and commercial properties with care and respect.
                </p>
              </div>
              <div className="p-6 sm:p-8 border-b border-outline-variant flex flex-col gap-3">
                <span className="font-label text-label-md text-primary">02</span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Appropriate Cleaning Equipment
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Surface-specific tools and solutions—from delicate solar brushes and glass squeegees to tank sanitization gear.
                </p>
              </div>
              <div className="p-6 sm:p-8 border-b sm:border-b-0 border-outline-variant sm:border-r flex flex-col gap-3">
                <span className="font-label text-label-md text-primary">03</span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Reliable Scheduling
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Clear arrival windows and coordinated visits planned around your household or facility timetable.
                </p>
              </div>
              <div className="p-6 sm:p-8 flex flex-col gap-3">
                <span className="font-label text-label-md text-primary">04</span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Customer-Focused Service
                </h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Transparent quoting and responsive coordination tailored to the exact scope your property needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — HOW IT WORKS */}
      <section className="bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-12 border-b border-outline-variant">
            <div>
              <span className="font-label text-label-md uppercase text-primary block mb-2">
                How It Works
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
                Getting a Cleaner Space Is Simple.
              </h2>
            </div>
            <a
              href="#quote"
              className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
            >
              <span>Start Your Request</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant pt-8">
            <div className="py-6 md:py-4 md:pr-8 flex flex-col gap-3">
              <span className="font-display text-display-md text-primary tabular-nums">01</span>
              <h3 className="font-title text-title-lg text-on-surface">
                Tell Us What You Need.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Select the service or combination of services for your home, office, tank, or solar installation.
              </p>
            </div>
            <div className="py-6 md:py-4 md:px-8 flex flex-col gap-3">
              <span className="font-display text-display-md text-primary tabular-nums">02</span>
              <h3 className="font-title text-title-lg text-on-surface">
                Receive Your Free Quote.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                We review your property details and send a clear, itemized quote with no hidden surprises.
              </p>
            </div>
            <div className="py-6 md:py-4 md:pl-8 flex flex-col gap-3">
              <span className="font-display text-display-md text-primary tabular-nums">03</span>
              <h3 className="font-title text-title-lg text-on-surface">
                Schedule Your Cleaning.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Pick a convenient date and time, and our equipped team arrives ready to get to work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — TRANSFORMATION GALLERY */}
      <GallerySection />

      {/* SECTION 08 — ABOUT THE BRAND */}
      <section id="about" className="bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <img
                src="/images/about-team.jpg"
                alt="Kallservices property-care team with organized commercial equipment"
                className="w-full aspect-[4/3] object-cover rounded-sm"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-6">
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
                Whether maintaining a family home, sanitizing water storage, or keeping commercial glass and rooftop solar panels clear, we bring one consistent standard to every address.
              </p>
              <div className="pt-2">
                <a
                  href="#quote"
                  className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
                >
                  <span>About Us &amp; Service Inquiries</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — SERVICE PROMISE (Honest Standards, No Fake Reviews) */}
      <section className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
        <div className="flex flex-col gap-3 pb-10 border-b border-outline-variant">
          <span className="font-label text-label-md uppercase text-primary">
            Our Service Promise
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            What You Can Expect on Every Visit
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 items-stretch">
          <article className="bg-surface-container-lowest border border-outline-variant rounded-sm p-6 flex flex-col justify-between gap-4 h-full">
            <div className="flex flex-col gap-3">
              <span className="material-symbols-outlined text-[26px] text-primary" aria-hidden="true">
                schedule
              </span>
              <h3 className="font-title text-title-lg text-on-surface">
                Clear Arrival Windows
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Pick a morning, midday, or afternoon slot that fits your routine, with direct WhatsApp updates before our team arrives.
              </p>
            </div>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-sm p-6 flex flex-col justify-between gap-4 h-full">
            <div className="flex flex-col gap-3">
              <span className="material-symbols-outlined text-[26px] text-primary" aria-hidden="true">
                cleaning_services
              </span>
              <h3 className="font-title text-title-lg text-on-surface">
                Equipment Brought to You
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                No need to supply chemicals or tools—our specialists bring vacuums, microfiber kits, descalers, tank pumps, and soft solar brushes.
              </p>
            </div>
          </article>

          <article className="bg-surface-container-lowest border border-outline-variant rounded-sm p-6 flex flex-col justify-between gap-4 h-full">
            <div className="flex flex-col gap-3">
              <span className="material-symbols-outlined text-[26px] text-primary" aria-hidden="true">
                verified
              </span>
              <h3 className="font-title text-title-lg text-on-surface">
                Upfront Scope &amp; Walkthrough
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Every visit starts with a quick surface check and ends with a final walkthrough so every corner meets your expectations.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION 09B — INTERACTIVE CLIENT REVIEWS */}
      <ReviewsSection />

      {/* SECTION 10 — APPOINTMENT BOOKING & WHATSAPP */}
      <section id="book" className="bg-surface-container-low border-t border-outline-variant">
        <div id="quote" className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16 lg:py-section">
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
    </>
  );
}
