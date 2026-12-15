export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-outline-variant">
      {items.map((item) => (
        <details
          key={item.question}
          name="faq-group"
          className="group border-b border-outline-variant py-5"
        >
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-title text-title-md text-on-surface">
            <span>{item.question}</span>
            <span
              className="material-symbols-outlined text-[20px] text-primary transition-transform duration-state-change group-open:rotate-45"
              aria-hidden="true"
            >
              add
            </span>
          </summary>
          <div className="pt-3 pr-8">
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {item.answer}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
