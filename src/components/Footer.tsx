'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SERVICE_LINKS = [
  { href: '/full-house-cleaning', label: 'Full House Cleaning' },
  { href: '/water-tank-cleaning', label: 'Water Tank Cleaning' },
  { href: '/bathroom-cleaning', label: 'Bathroom Cleaning' },
  { href: '/glass-cleaning', label: 'Glass Cleaning' },
  { href: '/solar-panel-cleaning', label: 'Solar Panel Cleaning' },
  { href: '/car-wash', label: 'Car Wash at Doorstep' },
];

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="bg-primary text-on-primary pb-20 md:pb-0">
      <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-primary-container">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <Link href="/" aria-label="Kall Services Home" className="inline-block w-fit">
              <img
                src="/images/logo-dark.png"
                alt="Kall Services — Cleaning Company"
                className="h-24 sm:h-28 w-auto object-contain shrink-0"
              />
            </Link>
            <p className="font-body text-body-sm text-primary-tint max-w-sm text-pretty">
              Professional cleaning and property-care services for residential homes, commercial spaces, water storage tanks, architectural glass, and rooftop solar installations.
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase text-secondary-light">
              Navigation
            </span>
            <Link href="/" className="font-body text-body-sm text-on-primary hover:text-secondary-light transition-colors">
              Home
            </Link>
            <Link href="/pricing" className="font-body text-body-sm text-on-primary hover:text-secondary-light transition-colors">
              Pricing
            </Link>
            <Link href="/before-after" className="font-body text-body-sm text-on-primary hover:text-secondary-light transition-colors">
              Before &amp; After
            </Link>
            <Link href="/#book" className="font-body text-body-sm text-on-primary hover:text-secondary-light transition-colors">
              Book Appointment
            </Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase text-secondary-light">
              Services
            </span>
            {SERVICE_LINKS.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className={`font-body text-body-sm transition-colors ${
                  pathname === service.href
                    ? 'text-accent font-semibold'
                    : 'text-on-primary hover:text-secondary-light'
                }`}
              >
                {service.label}
              </Link>
            ))}
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <span className="font-label text-label-md uppercase text-secondary-light">
              Contact &amp; Location
            </span>
            <span className="font-body text-body-sm text-primary-tint">
              Yeshwantpur, Bengaluru, Karnataka
            </span>
            <a
              href="tel:+919742714766"
              className="font-body text-body-sm text-on-primary hover:text-secondary-light transition-colors"
            >
              +91 97427 14766
            </a>
            <a
              href="mailto:info@kallservices.in"
              className="font-body text-body-sm text-primary-tint hover:text-secondary-light transition-colors"
            >
              info@kallservices.in
            </a>
            <a
              href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20a%20cleaning%20service."
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-sm text-secondary-light hover:underline"
            >
              WhatsApp Direct
            </a>
            <div className="flex items-center gap-4 pt-2">
              <Link href="/#quote" className="font-label text-label-md text-on-primary hover:text-secondary-light">
                Instagram
              </Link>
              <Link href="/#quote" className="font-label text-label-md text-on-primary hover:text-secondary-light">
                LinkedIn
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <span className="font-body text-body-sm text-primary-tint">
              Kall Services — Cleaning Company
            </span>
            <span className="hidden sm:inline text-primary-tint/50" aria-hidden="true">
              ·
            </span>
            <span className="font-body text-body-sm text-primary-tint">
              Website by{' '}
              <a
                href="https://raylancer.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary-light hover:underline font-medium"
              >
                Raylancer Services
              </a>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/#quote" className="font-body text-body-sm text-primary-tint hover:text-on-primary">
              Privacy Policy
            </Link>
            <Link href="/#quote" className="font-body text-body-sm text-primary-tint hover:text-on-primary">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
