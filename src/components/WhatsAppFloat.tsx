'use client';

import { useState } from 'react';

const QUICK_TOPICS = [
  'Full House Cleaning (from ₹2,999)',
  'Water Tank Cleaning 1000L (₹999)',
  'Club House Cleaning (₹899)',
  'Solar Panel Cleaning (₹600)',
  'Bathroom Cleaning (₹599)',
  'Glass Cleaning (₹399)',
  'Car Wash at Doorstep (₹299)',
];

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="hidden md:flex fixed bottom-5 right-5 z-50 flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="WhatsApp Quick Chat"
          className="w-72 sm:w-80 bg-surface-container-lowest border border-[#128C7E]/30 rounded-sm overflow-hidden shadow-lg"
        >
          <div className="bg-[#075E54] text-white px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="inline-flex rounded-full h-2.5 w-2.5 bg-[#25D366]" />
              </span>
              <div>
                <p className="font-title text-title-md leading-tight text-white">Kall Services</p>
                <p className="font-body text-[12px] text-[#D1F4DF]">
                  WhatsApp Booking &amp; Support
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp chat"
              className="text-[#D1F4DF] hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <div className="p-4 bg-[#F0F7F4] flex flex-col gap-3">
            <p className="font-body text-body-sm text-on-surface-variant">
              Select a service to start a pre-filled WhatsApp message:
            </p>
            <div className="flex flex-col gap-1.5">
              {QUICK_TOPICS.map((topic) => {
                const text = encodeURIComponent(
                  `Hi Kall Services, I would like to book ${topic} and get a quote.`
                );
                return (
                  <a
                    key={topic}
                    href={`https://wa.me/919742714766?text=${text}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3 py-2.5 rounded-sm border border-[#128C7E]/25 bg-white hover:border-[#25D366] hover:bg-[#E7F8EE] font-label text-label-md text-[#075E54] transition-colors"
                  >
                    <span>{topic}</span>
                    <span className="material-symbols-outlined text-[16px] text-[#128C7E]" aria-hidden="true">
                      arrow_outward
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Chat with Kall Services on WhatsApp"
        className="inline-flex items-center gap-3 bg-[#128C7E] hover:bg-[#075E54] text-white border border-[#25D366]/40 px-6 py-4 rounded-full font-label text-[16px] font-bold shadow-xl transition-all hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075E54]"
      >
        <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#25D366]" aria-hidden="true" />
        <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
          chat
        </span>
        <span>WhatsApp Chat</span>
      </button>
    </div>
  );
}
