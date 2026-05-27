import Link from "next/link";

const featured = [
  { id: 1, style: "Blackwork", title: "Geometric sleeve" },
  { id: 2, style: "Fine Line", title: "Botanical illustration" },
  { id: 3, style: "Traditional", title: "Classic American eagle" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.07)_0%,_transparent_65%)]" />

        <p className="relative font-cinzel text-gold text-[10px] tracking-[0.5em] uppercase mb-6">
          Custom Tattoo Artistry
        </p>
        <h1 className="relative font-cinzel text-5xl md:text-7xl lg:text-8xl tracking-wide text-stone-100 mb-6 leading-tight">
          Tattoos by
          <br />
          <span className="text-gold">Patrick</span>
        </h1>
        <p className="relative text-stone-400 max-w-sm text-sm leading-relaxed mb-10">
          Bringing your vision to life through custom ink. Blackwork, fine line,
          and traditional — all drawn from scratch for you.
        </p>
        <div className="relative flex flex-col sm:flex-row gap-4">
          <Link
            href="/booking"
            className="px-8 py-3.5 bg-gold text-ink font-cinzel text-xs tracking-widest uppercase hover:bg-gold-dark transition-colors"
          >
            Book a Session
          </Link>
          <Link
            href="/portfolio"
            className="px-8 py-3.5 border border-stone-700 text-stone-300 font-cinzel text-xs tracking-widest uppercase hover:border-stone-400 hover:text-stone-100 transition-colors"
          >
            View Portfolio
          </Link>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-stone-700">
          <span className="text-[9px] tracking-[0.4em] uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-stone-700 to-transparent" />
        </div>
      </section>

      {/* Featured Work */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="flex items-center gap-6 mb-12">
          <div className="h-px flex-1 bg-stone-800" />
          <h2 className="font-cinzel text-sm tracking-[0.3em] uppercase text-stone-400">
            Featured Work
          </h2>
          <div className="h-px flex-1 bg-stone-800" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featured.map((piece) => (
            <div
              key={piece.id}
              className="group relative overflow-hidden bg-ink-card border border-stone-800 aspect-[3/4]"
            >
              {/* Replace this div with <Image /> once you add photos to /public/portfolio/ */}
              <div className="absolute inset-0 bg-gradient-to-br from-stone-900 to-stone-800 flex items-center justify-center">
                <span className="text-stone-700 text-xs tracking-wider uppercase">
                  Add photo
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-gold text-[10px] tracking-widest uppercase">
                  {piece.style}
                </p>
                <p className="text-stone-200 text-sm mt-1">{piece.title}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/portfolio"
            className="text-[10px] tracking-[0.25em] uppercase text-gold border-b border-gold/40 pb-0.5 hover:border-gold transition-colors"
          >
            View Full Portfolio →
          </Link>
        </div>
      </section>

      {/* About teaser */}
      <section className="border-t border-b border-stone-800 bg-ink-light">
        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
          <div className="bg-ink-card border border-stone-800 aspect-square flex items-center justify-center">
            <span className="text-stone-700 text-xs tracking-wider uppercase">
              Artist photo
            </span>
          </div>
          <div>
            <p className="text-gold text-[10px] tracking-[0.4em] uppercase mb-4">
              The Artist
            </p>
            <h2 className="font-cinzel text-3xl md:text-4xl text-stone-100 mb-6 leading-snug">
              Art that lives
              <br />
              on your skin.
            </h2>
            <p className="text-stone-400 leading-relaxed mb-4">
              Based in the greater area, Patrick has been tattooing for over a
              decade — crafting custom pieces that tell stories. Every design is
              drawn from scratch and tailored to you.
            </p>
            <p className="text-stone-400 leading-relaxed mb-8">
              Follow along on Instagram{" "}
              <a
                href="https://www.instagram.com/tattoosbypatrick"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:underline"
              >
                @tattoosbypatrick
              </a>{" "}
              to see the latest work.
            </p>
            <Link
              href="/about"
              className="text-[10px] tracking-[0.25em] uppercase text-gold border-b border-gold/40 pb-0.5 hover:border-gold transition-colors"
            >
              Learn More →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-28 text-center">
        <h2 className="font-cinzel text-3xl md:text-5xl text-stone-100 mb-4">
          Ready for your
          <br />
          <span className="text-gold">next piece?</span>
        </h2>
        <p className="text-stone-400 mb-10 max-w-sm mx-auto text-sm">
          Consultations are free. Reach out to discuss your idea and get a
          custom quote.
        </p>
        <Link
          href="/booking"
          className="inline-block px-10 py-4 bg-gold text-ink font-cinzel text-xs tracking-widest uppercase hover:bg-gold-dark transition-colors"
        >
          Book a Consultation
        </Link>
      </section>
    </>
  );
}
