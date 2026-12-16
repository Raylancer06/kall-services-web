'use client';

interface Review {
  id: string;
  name: string;
  area: string;
  service: string;
  rating: number;
  comment: string;
}

const ROW_ONE_REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Rajesh Kulkarni',
    area: 'Yeshwantpur, Bengaluru',
    service: 'Full House (3 BHK)',
    rating: 5,
    comment:
      'Booked the 3 BHK deep cleaning before shifting in. Team arrived on time with all machines and left the marble floors spotless.',
  },
  {
    id: 'r2',
    name: 'Sneha Nair',
    area: 'Malleswaram, Bengaluru',
    service: 'Bathroom Cleaning',
    rating: 5,
    comment:
      'Hard-water stains on our frameless shower glass were completely removed without scratching. Very polite team and clear ₹599 pricing.',
  },
  {
    id: 'r3',
    name: 'Prashanth Gowda',
    area: 'Mathikere, Bengaluru',
    service: 'Water Tank (1000L)',
    rating: 5,
    comment:
      'They drained our overhead 1000L tank, vacuumed all settled mud, scrubbed the walls with pressure washer, and sanitized it cleanly.',
  },
  {
    id: 'r4',
    name: 'Anitha Reddy',
    area: 'Rajajinagar, Bengaluru',
    service: 'Car Wash at Doorstep',
    rating: 5,
    comment:
      'Super convenient doorstep car wash at ₹299. Windshield, alloy wheels, and interior mats were spotless in 30 minutes.',
  },
  {
    id: 'r5',
    name: 'Vikram Deshmukh',
    area: 'Sadashivanagar, Bengaluru',
    service: 'Solar Panel Cleaning',
    rating: 5,
    comment:
      'Cleaned all 12 rooftop solar panels early morning using soft water-fed brushes. Power output improved immediately.',
  },
  {
    id: 'r6',
    name: 'Deepa Hegde',
    area: 'Yeshwantpur, Bengaluru',
    service: 'Full House (2 BHK)',
    rating: 5,
    comment:
      'Kitchen chimney hood, cabinet exteriors, and balcony tiles look brand new. Worth every rupee of the ₹3,999 package.',
  },
  {
    id: 'r7',
    name: 'Karthik Shetty',
    area: 'Hebbal, Bengaluru',
    service: 'Glass Cleaning',
    rating: 5,
    comment:
      'Floor-to-ceiling balcony glass had heavy rain marks. Their squeegee finish left zero streaks and even cleaned the sliding tracks.',
  },
  {
    id: 'r8',
    name: 'Meera Krishnan',
    area: 'Sanjaynagar, Bengaluru',
    service: 'Full House (4 BHK)',
    rating: 5,
    comment:
      'Booked the 4 BHK package for our duplex. Four specialists worked systematically from top shelves down to the granite flooring.',
  },
  {
    id: 'r9',
    name: 'Suresh Babu',
    area: 'Peenya, Bengaluru',
    service: 'Club House Cleaning',
    rating: 5,
    comment:
      'Our apartment association booked Kall Services for the club house lounge and gym glass. Quick turnaround and neat work.',
  },
  {
    id: 'r10',
    name: 'Nandini Rao',
    area: 'Vijayanagar, Bengaluru',
    service: 'Bathroom Cleaning',
    rating: 5,
    comment:
      'Grout lines and chrome taps were dull for months. One visit restored the shine and removed all soap residue.',
  },
];

const ROW_TWO_REVIEWS: Review[] = [
  {
    id: 'r11',
    name: 'Arjun Menon',
    area: 'Yeshwantpur, Bengaluru',
    service: 'Car Wash at Doorstep',
    rating: 5,
    comment:
      'Booked on WhatsApp at 9 AM and the technician was at our basement parking by 11 AM. Very neat microfiber wash.',
  },
  {
    id: 'r12',
    name: 'Kavitha Sharma',
    area: 'RT Nagar, Bengaluru',
    service: 'Full House (1 BHK)',
    rating: 5,
    comment:
      'Transparent ₹2,999 rate for my 1 BHK flat with zero hidden charges. Even the window grills and fans were dusted properly.',
  },
  {
    id: 'r13',
    name: 'Manjunath K.',
    area: 'Nandini Layout, Bengaluru',
    service: 'Water Tank (1000L)',
    rating: 5,
    comment:
      'Professional dewatering pump and high-pressure cleaning. They showed us the clean tank interior before refilling.',
  },
  {
    id: 'r14',
    name: 'Priya Venkatesh',
    area: 'Malleswaram, Bengaluru',
    service: 'Solar Panel Cleaning',
    rating: 5,
    comment:
      'No harsh chemicals and no stepping on panels. Soft telescopic brush cleaned bird droppings and dust safely.',
  },
  {
    id: 'r15',
    name: 'Harish Bhat',
    area: 'Yelahanka, Bengaluru',
    service: 'Full House (3 BHK)',
    rating: 5,
    comment:
      'Post-painting dust was everywhere in our new flat. Kall Services cleared every corner, wardrobe top, and glass partition.',
  },
  {
    id: 'r16',
    name: 'Divya Joshi',
    area: 'Yeshwantpur, Bengaluru',
    service: 'Bathroom Cleaning',
    rating: 5,
    comment:
      'Used stone-safe cleaners on our Italian marble vanity and descaled the shower head. Very attentive to delicate surfaces.',
  },
  {
    id: 'r17',
    name: 'Rohan Agarwal',
    area: 'Sahakarnagar, Bengaluru',
    service: 'Car Wash at Doorstep',
    rating: 5,
    comment:
      'My SUV was covered in highway mud. At ₹299 right in my driveway, this is way better than waiting at a wash centre.',
  },
  {
    id: 'r18',
    name: 'Lakshmi Narayanan',
    area: 'Basaveshwaranagar, Bengaluru',
    service: 'Glass Cleaning',
    rating: 5,
    comment:
      'Cleaned all exterior French windows and staircase glass railings. Natural light inside the house feels twice as bright now.',
  },
  {
    id: 'r19',
    name: 'Naveen Kumar',
    area: 'Jalahalli, Bengaluru',
    service: 'Club House Cleaning',
    rating: 5,
    comment:
      'Reliable team for our weekend apartment hall and indoor games area cleaning. Punctual arrival and great coordination.',
  },
  {
    id: 'r20',
    name: 'Shweta Iyer',
    area: 'Yeshwantpur, Bengaluru',
    service: 'Full House (2 BHK)',
    rating: 5,
    comment:
      'Booked for festival deep cleaning. Uniformed staff, own vacuum & steam gear, and zero follow-up hassle.',
  },
];

function TestimonialCard({ rev }: { rev: Review }) {
  const initials = rev.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="w-[300px] sm:w-[350px] shrink-0 bg-surface-container-lowest border border-outline-variant hover:border-primary transition-colors rounded-sm p-5 sm:p-6 flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((s) => (
              <span
                key={s}
                className="material-symbols-outlined text-[18px] text-accent"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                star
              </span>
            ))}
          </div>
          <span className="px-2 py-0.5 rounded-sm bg-primary-tint text-on-primary-tint font-label text-[11px]">
            {rev.service}
          </span>
        </div>

        <p className="font-body text-body-sm text-on-surface text-pretty leading-relaxed">
          “{rev.comment}”
        </p>
      </div>

      <footer className="pt-3 border-t border-outline-variant flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label text-label-sm shrink-0">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="font-title text-title-md text-on-surface truncate leading-tight">
            {rev.name}
          </p>
          <p className="font-body text-[12px] text-on-surface-variant truncate">{rev.area}</p>
        </div>
      </footer>
    </article>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-12 lg:py-section border-t border-outline-variant overflow-hidden bg-surface"
    >
      <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-label text-label-md uppercase text-primary block mb-2">
            Client Testimonials · 20+ Verified Stories
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface text-balance">
            Trusted by Homes Across Bengaluru.
          </h2>
        </div>
        <p className="font-body text-body-sm text-on-surface-variant">
          Hover over any review to pause
        </p>
      </div>

      {/* Dual Marquee Container */}
      <div className="marquee-wrap flex flex-col gap-5">
        {/* Row 1: Right to Left */}
        <div className="w-full overflow-hidden">
          <div className="animate-marquee-rtl gap-5 px-2.5">
            {[...ROW_ONE_REVIEWS, ...ROW_ONE_REVIEWS].map((rev, idx) => (
              <TestimonialCard key={`row1-${rev.id}-${idx}`} rev={rev} />
            ))}
          </div>
        </div>

        {/* Row 2: Left to Right */}
        <div className="w-full overflow-hidden">
          <div className="animate-marquee-ltr gap-5 px-2.5">
            {[...ROW_TWO_REVIEWS, ...ROW_TWO_REVIEWS].map((rev, idx) => (
              <TestimonialCard key={`row2-${rev.id}-${idx}`} rev={rev} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
