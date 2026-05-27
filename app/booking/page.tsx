"use client";
import { useState, FormEvent, ChangeEvent } from "react";
import Link from "next/link";

const ARTIST_EMAIL = "patricknguyen404@gmail.com";

type FormState = {
  name: string;
  email: string;
  phone: string;
  style: string;
  description: string;
  placement: string;
  size: string;
  budget: string;
  heardFrom: string;
};

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  style: "",
  description: "",
  placement: "",
  size: "",
  budget: "",
  heardFrom: "",
};

const inputClass =
  "w-full bg-ink border border-stone-700 text-stone-100 px-4 py-3 text-sm placeholder-stone-600 focus:outline-none focus:border-gold transition-colors";

export default function BookingPage() {
  const [form, setForm] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);

  const set =
    (field: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = [
      `Name: ${form.name}`,
      `Phone: ${form.phone || "—"}`,
      `Style: ${form.style}`,
      `Description: ${form.description}`,
      `Placement: ${form.placement}`,
      `Size: ${form.size || "—"}`,
      `Budget: ${form.budget || "—"}`,
      `Heard from: ${form.heardFrom || "—"}`,
      "",
      "* Feel free to attach reference images to this email.",
    ].join("\n");

    window.location.href = `mailto:${ARTIST_EMAIL}?subject=${encodeURIComponent(
      `Tattoo Inquiry — ${form.name}`
    )}&body=${encodeURIComponent(body)}`;

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-24 max-w-lg mx-auto px-6 text-center">
        <p className="font-cinzel text-gold text-2xl tracking-wide mb-4">
          Thank You
        </p>
        <p className="text-stone-400 text-sm mb-8">
          Your inquiry has been sent. Patrick typically responds within 48 hours.
        </p>
        <Link
          href="/"
          className="text-[10px] tracking-[0.25em] uppercase text-gold border-b border-gold/40 pb-0.5 hover:border-gold transition-colors"
        >
          Back to Home →
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 max-w-2xl mx-auto px-6">
      <div className="mb-12 text-center">
        <p className="text-gold text-[10px] tracking-[0.5em] uppercase mb-4">
          Get in Touch
        </p>
        <h1 className="font-cinzel text-4xl md:text-5xl text-stone-100 tracking-wide mb-4">
          Book a Session
        </h1>
        <p className="text-stone-400 text-sm max-w-md mx-auto">
          Fill out the form below and Patrick will get back to you within 48
          hours to discuss your project and availability.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-2">
              Name *
            </label>
            <input
              required
              value={form.name}
              onChange={set("name")}
              placeholder="Your full name"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-2">
              Email *
            </label>
            <input
              required
              type="email"
              value={form.email}
              onChange={set("email")}
              placeholder="your@email.com"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-[10px] tracking-widests uppercase text-stone-400 mb-2">
              Phone
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={set("phone")}
              placeholder="Optional"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-2">
              Style *
            </label>
            <select
              required
              value={form.style}
              onChange={set("style")}
              className={inputClass + " cursor-pointer"}
            >
              <option value="">Select a style</option>
              {[
                "Blackwork",
                "Fine Line",
                "Traditional",
                "Neo-Traditional",
                "Color",
                "Other / Not sure",
              ].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-2">
            Tattoo Description *
          </label>
          <textarea
            required
            rows={4}
            value={form.description}
            onChange={set("description")}
            placeholder="Describe your idea in as much detail as possible."
            className={inputClass + " resize-none"}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-2">
              Placement *
            </label>
            <input
              required
              value={form.placement}
              onChange={set("placement")}
              placeholder="e.g. left forearm, upper back"
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-2">
              Approximate Size
            </label>
            <input
              value={form.size}
              onChange={set("size")}
              placeholder='e.g. 4" × 6"'
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-2">
              Budget Range
            </label>
            <select
              value={form.budget}
              onChange={set("budget")}
              className={inputClass + " cursor-pointer"}
            >
              <option value="">Select a range</option>
              {[
                "Under $200",
                "$200–$500",
                "$500–$1,000",
                "$1,000+",
                "Not sure yet",
              ].map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[10px] tracking-widest uppercase text-stone-400 mb-2">
              How did you hear about us?
            </label>
            <input
              value={form.heardFrom}
              onChange={set("heardFrom")}
              placeholder="Instagram, referral, etc."
              className={inputClass}
            />
          </div>
        </div>

        <p className="text-xs text-stone-600">
          * You can attach reference images in the email that opens after
          submitting.
        </p>

        <button
          type="submit"
          className="w-full mt-2 py-4 bg-gold text-ink font-cinzel text-xs tracking-widest uppercase hover:bg-gold-dark transition-colors"
        >
          Submit Inquiry
        </button>
      </form>
    </div>
  );
}
