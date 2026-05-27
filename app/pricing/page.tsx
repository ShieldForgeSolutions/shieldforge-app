const tiers = [
  {
    size: "Small",
    desc: "Under 3 inches, simple design",
    range: "From $100",
  },
  {
    size: "Medium",
    desc: "3–6 inches, moderate detail",
    range: "From $250",
  },
  {
    size: "Large",
    desc: "6+ inches, high detail",
    range: "From $500",
  },
  {
    size: "Full Day",
    desc: "Large-scale or multi-session pieces",
    range: "By quote",
  },
];

const faqs = [
  {
    q: "Do you require a deposit?",
    a: "Yes — all bookings require a non-refundable deposit to hold your appointment. The deposit goes toward your session total.",
  },
  {
    q: "How do I care for my new tattoo?",
    a: "Patrick walks you through aftercare at your appointment. Generally: keep it clean, moisturized, out of direct sun, and avoid submerging in water for at least two weeks.",
  },
  {
    q: "Do you offer touch-ups?",
    a: "Yes. One complimentary touch-up is included for all pieces within 3 months of the original session.",
  },
  {
    q: "Can I bring my own design?",
    a: "Absolutely. Reference images and your own concepts are welcome. Patrick will work with your idea and adapt it for the best result on skin.",
  },
  {
    q: "How far in advance should I book?",
    a: "Patrick is typically booked 4–8 weeks out. For larger or more complex pieces, reach out as early as possible.",
  },
  {
    q: "What is the minimum age?",
    a: "18 years old with valid government-issued ID. No exceptions.",
  },
];

export default function PricingPage() {
  return (
    <div className="pt-32 pb-24 max-w-6xl mx-auto px-6">
      <div className="mb-16 text-center">
        <p className="text-gold text-[10px] tracking-[0.5em] uppercase mb-4">
          Investment
        </p>
        <h1 className="font-cinzel text-4xl md:text-5xl text-stone-100 tracking-wide">
          Pricing
        </h1>
        <p className="text-stone-400 mt-4 max-w-md mx-auto text-sm">
          All pricing is project-based and discussed during a free consultation.
          The figures below are general starting points.
        </p>
      </div>

      {/* Tiers */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {tiers.map(({ size, desc, range }) => (
          <div
            key={size}
            className="border border-stone-800 bg-ink-card p-6 flex flex-col gap-4"
          >
            <p className="font-cinzel text-gold tracking-wider">{size}</p>
            <p className="text-stone-500 text-xs leading-relaxed flex-1">{desc}</p>
            <p className="font-cinzel text-stone-200 text-xl">{range}</p>
          </div>
        ))}
      </div>

      <div className="border border-stone-800 bg-ink-card p-5 mb-24 text-xs text-stone-400 leading-relaxed">
        <span className="text-stone-300 font-medium">Note: </span>
        Hourly rates apply for larger pieces. Custom quotes are provided during
        consultation. Prices vary based on complexity, placement, and size.
        Deposits are required to hold all appointments.
      </div>

      {/* FAQ */}
      <div className="flex items-center gap-6 mb-10">
        <div className="h-px flex-1 bg-stone-800" />
        <h2 className="font-cinzel text-sm tracking-[0.3em] uppercase text-stone-400">
          FAQ
        </h2>
        <div className="h-px flex-1 bg-stone-800" />
      </div>

      <div className="divide-y divide-stone-800 border border-stone-800">
        {faqs.map(({ q, a }) => (
          <details key={q} className="group bg-ink-card">
            <summary className="flex items-center justify-between px-6 py-4 cursor-pointer select-none">
              <span className="text-stone-200 text-sm">{q}</span>
              <span className="text-gold text-lg leading-none ml-4 shrink-0 group-open:rotate-45 transition-transform duration-200">
                +
              </span>
            </summary>
            <p className="px-6 pb-5 pt-1 text-stone-400 text-sm leading-relaxed">
              {a}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
