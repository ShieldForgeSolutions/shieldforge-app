const specialties = [
  {
    name: "Blackwork",
    desc: "Bold, graphic, and timeless. Geometric patterns, dotwork, and illustrative pieces that age beautifully.",
  },
  {
    name: "Fine Line",
    desc: "Delicate, intricate work with thin lines — portraits, botanicals, and minimalist designs executed with precision.",
  },
  {
    name: "Traditional",
    desc: "Classic American traditional with bold outlines, solid color fills, and iconic imagery built to last.",
  },
  {
    name: "Neo-Traditional",
    desc: "A modern take on traditional — richer detail, more shading, and illustrative depth without losing the boldness.",
  },
];

const stats: [string, string][] = [
  ["10+", "Years tattooing"],
  ["500+", "Custom pieces"],
  ["100%", "Original designs"],
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24">
      {/* Bio */}
      <div className="max-w-6xl mx-auto px-6 mb-24 grid md:grid-cols-2 gap-16 items-center">
        <div className="bg-ink-card border border-stone-800 aspect-[3/4] flex items-center justify-center">
          <span className="text-stone-700 text-xs tracking-wider uppercase">
            Artist photo
          </span>
        </div>
        <div>
          <p className="text-gold text-[10px] tracking-[0.5em] uppercase mb-4">
            About the Artist
          </p>
          <h1 className="font-cinzel text-4xl md:text-5xl text-stone-100 tracking-wide mb-8">
            Patrick
          </h1>
          <div className="space-y-4 text-stone-400 leading-relaxed text-sm">
            <p>
              Tattooing is a conversation between artist and wearer — one that
              lives on skin for a lifetime. That weight drives everything Patrick
              does at the needle.
            </p>
            <p>
              With over a decade behind the machine, Patrick brings a meticulous
              eye and a collaborative approach to every piece. Whether it&apos;s
              a small delicate design or a full sleeve, the process always starts
              with listening.
            </p>
            <p>
              Every tattoo is drawn from scratch. No flash, no clip art. Just
              original work made specifically for you.
            </p>
          </div>

          <div className="mt-10 flex gap-8">
            {stats.map(([num, label]) => (
              <div key={label}>
                <p className="font-cinzel text-2xl text-gold">{num}</p>
                <p className="text-[10px] text-stone-500 tracking-widest uppercase mt-1">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Specialties */}
      <div className="border-t border-stone-800 bg-ink-light">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="flex items-center gap-6 mb-12">
            <div className="h-px flex-1 bg-stone-800" />
            <h2 className="font-cinzel text-sm tracking-[0.3em] uppercase text-stone-400">
              Specialties
            </h2>
            <div className="h-px flex-1 bg-stone-800" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {specialties.map((s) => (
              <div
                key={s.name}
                className="border border-stone-800 bg-ink-card p-6"
              >
                <p className="font-cinzel text-gold tracking-wider mb-2">
                  {s.name}
                </p>
                <p className="text-stone-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Studio */}
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="flex items-center gap-6 mb-12">
          <div className="h-px flex-1 bg-stone-800" />
          <h2 className="font-cinzel text-sm tracking-[0.3em] uppercase text-stone-400">
            Studio
          </h2>
          <div className="h-px flex-1 bg-stone-800" />
        </div>
        <div className="grid sm:grid-cols-3 gap-4 text-center">
          {[
            { label: "Location", value: "Provided upon booking" },
            { label: "Hours", value: "By appointment only" },
            { label: "Instagram", value: "@tattoosbypatrick" },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="border border-stone-800 bg-ink-card p-8"
            >
              <p className="text-[10px] text-stone-500 tracking-widest uppercase mb-3">
                {label}
              </p>
              {label === "Instagram" ? (
                <a
                  href="https://www.instagram.com/tattoosbypatrick"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold text-sm hover:underline"
                >
                  {value}
                </a>
              ) : (
                <p className="text-stone-200 text-sm">{value}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
