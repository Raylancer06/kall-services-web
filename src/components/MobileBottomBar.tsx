'use client';

import Link from 'next/link';

export function MobileBottomBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-surface-container-lowest border-t border-outline-variant px-3 py-2 flex items-center gap-2 shadow-[0_-4px_16px_rgba(16,32,48,0.08)]">
      <a
        href="tel:+919742714766"
        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded border border-outline-variant bg-surface text-on-surface font-label text-[12px] font-semibold active:bg-surface-container-low"
      >
        <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
          call
        </span>
        <span>Call</span>
      </a>
      <a
        href="https://wa.me/919742714766?text=Hi%20Kall%20Services%2C%20I%20would%20like%20to%20book%20a%20cleaning%20service."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-2 rounded bg-[#128C7E] active:bg-[#075E54] text-white font-label text-[12px] font-semibold"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          chat
        </span>
        <span>WhatsApp</span>
      </a>
      <Link
        href="/#book"
        className="flex-[1.3] inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded bg-primary active:bg-primary-container text-on-primary font-label text-[12px] font-semibold"
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          calendar_month
        </span>
        <span>Book Now</span>
      </Link>
    </div>
  );
}
