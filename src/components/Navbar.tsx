'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const SERVICE_LINKS = [
  { href: '/full-house-cleaning', label: 'Full House Cleaning' },
  { href: '/water-tank-cleaning', label: 'Water Tank Cleaning' },
  { href: '/bathroom-cleaning', label: 'Bathroom Cleaning' },
  { href: '/glass-cleaning', label: 'Glass Cleaning' },
  { href: '/solar-panel-cleaning', label: 'Solar Panel Cleaning' },
  { href: '/car-wash', label: 'Car Wash at Doorstep' },
];

export function Navbar() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isServicePage = SERVICE_LINKS.some((s) => pathname === s.href);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 h-20 sm:h-24 lg:h-28 flex items-center justify-between gap-gutter-md">
        <Link
          href="/"
          aria-label="Kall Services Home"
          className="flex items-center group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
        >
          <img
            src="/images/logo-light.png"
            alt="Kall Services — Cleaning Company"
            className="h-16 sm:h-20 lg:h-24 w-auto object-contain shrink-0"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
          <Link
            href="/"
            className={`font-label text-label-lg py-1 transition-colors duration-state-change ${
              pathname === '/'
                ? 'text-primary border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Home
          </Link>
          <Link
            href="/#about"
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            About Us
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-controls="services-dropdown-menu"
              onClick={(e) => {
                e.stopPropagation();
                setDropdownOpen((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1 font-label text-label-lg py-1 transition-colors duration-state-change ${
                isServicePage
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span>Services</span>
              <span
                className={`material-symbols-outlined text-[18px] transition-transform duration-state-change ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            {dropdownOpen && (
              <div
                id="services-dropdown-menu"
                className="absolute left-0 top-full mt-3 w-64 bg-surface-container-lowest border border-outline-variant rounded-sm py-2 z-50"
              >
                {SERVICE_LINKS.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className={`block px-4 py-2.5 font-body text-body-sm transition-colors ${
                      pathname === service.href
                        ? 'bg-primary-tint text-primary font-semibold'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/pricing"
            className={`font-label text-label-lg py-1 transition-colors duration-state-change ${
              pathname === '/pricing'
                ? 'text-primary border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Pricing
          </Link>
          <Link
            href="/before-after"
            className={`font-label text-label-lg py-1 transition-colors duration-state-change ${
              pathname === '/before-after'
                ? 'text-primary border-b-2 border-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Before &amp; After
          </Link>
          <Link
            href="/#book"
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
          >
            Book Now
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20a%20cleaning%20service."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white px-5 py-3 rounded font-label text-label-lg transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              chat
            </span>
            <span>WhatsApp</span>
          </a>
          <Link
            href="/#book"
            className="hidden sm:inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              calendar_month
            </span>
            <span>Book Appointment</span>
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-gutter-md py-5 pb-8"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            <Link
              href="/"
              className={`font-title text-title-md py-1 ${
                pathname === '/' ? 'text-primary' : 'text-on-surface'
              }`}
            >
              Home
            </Link>
            <Link href="/#about" className="font-title text-title-md text-on-surface py-1">
              About Us
            </Link>
            <div className="border-y border-outline-variant py-3 flex flex-col gap-2">
              <span className="font-label text-label-md uppercase text-on-surface-variant">
                Services
              </span>
              {SERVICE_LINKS.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className={`font-body text-body-md pl-2 py-1 ${
                    pathname === service.href
                      ? 'text-primary font-semibold'
                      : 'text-on-surface'
                  }`}
                >
                  {service.label}
                </Link>
              ))}
            </div>
            <Link
              href="/pricing"
              className={`font-title text-title-md py-1 ${
                pathname === '/pricing' ? 'text-primary' : 'text-on-surface'
              }`}
            >
              Pricing
            </Link>
            <Link
              href="/before-after"
              className={`font-title text-title-md py-1 ${
                pathname === '/before-after' ? 'text-primary' : 'text-on-surface'
              }`}
            >
              Before &amp; After Photos
            </Link>
            <Link href="/#book" className="font-title text-title-md text-on-surface py-1">
              Book Appointment
            </Link>
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <a
                href="tel:+919742714766"
                className="inline-flex items-center justify-center gap-1.5 border border-outline-variant bg-surface text-on-surface px-4 py-3 rounded font-label text-label-md"
              >
                <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
                  call
                </span>
                <span>Call Now</span>
              </a>
              <a
                href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20a%20cleaning%20service."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 bg-[#128C7E] hover:bg-[#075E54] text-white px-4 py-3 rounded font-label text-label-md transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
