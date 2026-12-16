'use client';

import { FormEvent, useState } from 'react';

const SERVICES = [
  '1 BHK Full House (₹2,999)',
  '2 BHK Full House (₹3,999)',
  '3 BHK Full House (₹4,999)',
  '4 BHK Full House (₹5,999)',
  'Water Tank 1000L (₹999)',
  'Club House (₹899)',
  'Solar Panel (₹600)',
  'Bathroom Cleaning (₹599)',
  'Glass Cleaning (₹399)',
  'Car Wash at Doorstep (₹299)',
];

const PROPERTY_TYPES = ['Apartment / Flat', 'Independent House / Villa', 'Office / Commercial'];

const TIME_SLOTS = ['Morning (8–11 AM)', 'Midday (11 AM–2 PM)', 'Afternoon (2–5 PM)'];

export function QuoteForm() {
  const [selectedServices, setSelectedServices] = useState<string[]>([SERVICES[0]]);
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPES[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [notes, setNotes] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    services: string[];
    propertyType: string;
    date: string;
    timeSlot: string;
    name: string;
    phone: string;
    area: string;
  } | null>(null);

  function toggleService(service: string) {
    setSelectedServices((prev) => {
      if (prev.includes(service)) {
        return prev.length > 1 ? prev.filter((s) => s !== service) : prev;
      }
      return [...prev, service];
    });
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmittedData({
      services: selectedServices,
      propertyType,
      date: preferredDate || 'Flexible / Earliest Available',
      timeSlot,
      name,
      phone,
      area,
    });
  }

  const whatsappSummary = encodeURIComponent(
    `Hi Kall Services,\nI'd like to book an appointment:\n• Service(s): ${selectedServices.join(', ')}\n• Property: ${propertyType}\n• Preferred Date: ${preferredDate || 'Earliest available'}\n• Arrival Window: ${timeSlot}\n• Name: ${name || 'Customer'}\n• Phone: ${phone || 'N/A'}\n• Area: ${area || 'N/A'}${notes ? `\n• Notes: ${notes}` : ''}`
  );

  if (submittedData) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex items-start gap-3 pb-4 border-b border-outline-variant">
          <span className="material-symbols-outlined text-[28px] text-primary shrink-0" aria-hidden="true">
            event_available
          </span>
          <div>
            <span className="font-label text-label-md uppercase text-primary">
              Appointment Request Received
            </span>
            <h3 className="font-headline text-headline-md text-on-surface mt-1">
              Thank you, {submittedData.name}.
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant mt-1">
              Our Kall Services coordinator will confirm your slot and share the quote shortly.
            </p>
          </div>
        </div>

        <div className="bg-surface-container-low p-5 rounded-sm grid grid-cols-1 sm:grid-cols-2 gap-4 font-body text-body-sm">
          <div>
            <span className="font-label text-label-sm uppercase text-on-surface-variant block">
              Services
            </span>
            <span className="text-on-surface font-medium">{submittedData.services.join(', ')}</span>
          </div>
          <div>
            <span className="font-label text-label-sm uppercase text-on-surface-variant block">
              Property Type
            </span>
            <span className="text-on-surface font-medium">{submittedData.propertyType}</span>
          </div>
          <div>
            <span className="font-label text-label-sm uppercase text-on-surface-variant block">
              Preferred Date &amp; Window
            </span>
            <span className="text-on-surface font-medium">
              {submittedData.date} · {submittedData.timeSlot}
            </span>
          </div>
          <div>
            <span className="font-label text-label-sm uppercase text-on-surface-variant block">
              Location &amp; Contact
            </span>
            <span className="text-on-surface font-medium">
              {submittedData.area} ({submittedData.phone})
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/919742714766?text=${whatsappSummary}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white px-5 py-3 rounded font-label text-label-lg transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              chat
            </span>
            <span>Send Directly on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmittedData(null)}
            className="inline-flex items-center justify-center border border-outline-variant px-5 py-3 rounded font-label text-label-lg text-on-surface hover:border-primary transition-colors"
          >
            Book Another Visit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form id="quote-form" onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Step 1: Service Selection */}
      <div className="flex flex-col gap-2.5">
        <span className="font-label text-label-md text-on-surface">
          1. Select Service(s)
        </span>
        <div className="flex flex-wrap gap-2">
          {SERVICES.map((service) => {
            const active = selectedServices.includes(service);
            return (
              <button
                key={service}
                type="button"
                onClick={() => toggleService(service)}
                className={`px-3.5 py-2 rounded-sm font-label text-label-md border transition-colors ${
                  active
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface border-outline-variant text-on-surface hover:border-primary'
                }`}
              >
                {service}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Property Type & Schedule */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="flex flex-col gap-2">
          <span className="font-label text-label-md text-on-surface">2. Property Type</span>
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          >
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="font-label text-label-md text-on-surface">Preferred Date</span>
          <input
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-3 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>
      </div>

      <div className="flex flex-col gap-2.5">
        <span className="font-label text-label-md text-on-surface">Preferred Arrival Window</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {TIME_SLOTS.map((slot) => {
            const active = timeSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setTimeSlot(slot)}
                className={`px-3 py-2.5 rounded-sm font-label text-label-sm border text-center transition-colors ${
                  active
                    ? 'bg-primary-tint text-on-primary-tint border-primary font-semibold'
                    : 'bg-surface border-outline-variant text-on-surface-variant hover:border-primary'
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Contact & Location */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">Full name</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">Phone / WhatsApp</span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 97427 14766"
            inputMode="tel"
            className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-md text-on-surface">Area / Locality</span>
          <input
            type="text"
            required
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="e.g. Yeshwantpur, Bengaluru"
            className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="font-label text-label-md text-on-surface">
          Property details (optional)
        </span>
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="BHK / tank capacity / number of bathrooms or solar panels"
          className="w-full rounded border border-outline-variant bg-surface-container-lowest px-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
        />
      </label>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center bg-primary text-on-primary px-6 py-3.5 sm:py-3 rounded font-label text-label-lg hover:bg-primary-container transition-colors"
        >
          <span>Confirm Appointment Request</span>
        </button>
        <a
          href={`https://wa.me/919742714766?text=${whatsappSummary}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white px-5 py-3.5 sm:py-3 rounded font-label text-label-lg transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            chat
          </span>
          <span>Send on WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
