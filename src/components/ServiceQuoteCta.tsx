import Link from 'next/link';

export function ServiceQuoteCta({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const whatsappHref = `https://wa.me/919742714766?text=${encodeURIComponent(
    `Hi Kall Services, I would like to book an appointment: ${title}`
  )}`;

  return (
    <section id="quote" className="bg-surface-container-lowest border-t border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-16">
        <div className="bg-primary text-on-primary p-8 sm:p-12 rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl flex flex-col gap-3">
            <span className="font-label text-label-md uppercase text-secondary-light">
              Ready When You Are
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
              {title}
            </h2>
            <p className="font-body text-body-md text-primary-tint text-pretty">{description}</p>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 shrink-0">
            <Link
              href="/#book"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary px-6 py-3.5 rounded font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                calendar_month
              </span>
              <span>Book Appointment</span>
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white border border-[#25D366]/40 px-6 py-3.5 rounded font-label text-label-lg transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chat
              </span>
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
