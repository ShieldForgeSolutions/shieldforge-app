"use client";
import { useState } from "react";

const categories = [
  "All",
  "Blackwork",
  "Fine Line",
  "Traditional",
  "Neo-Traditional",
  "Color",
];

const pieces = [
  { id: 1, category: "Blackwork", title: "Geometric sleeve", tall: true },
  { id: 2, category: "Fine Line", title: "Botanical arm piece", tall: false },
  { id: 3, category: "Traditional", title: "American eagle chest", tall: true },
  { id: 4, category: "Neo-Traditional", title: "Fox with florals", tall: false },
  { id: 5, category: "Blackwork", title: "Mandala back piece", tall: true },
  { id: 6, category: "Fine Line", title: "Portrait wrist", tall: false },
  { id: 7, category: "Color", title: "Watercolor koi", tall: true },
  { id: 8, category: "Traditional", title: "Panther thigh", tall: false },
  { id: 9, category: "Blackwork", title: "Dotwork compass", tall: true },
];

export default function PortfolioPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? pieces : pieces.filter((p) => p.category === active);

  return (
    <div className="pt-32 pb-24 max-w-6xl mx-auto px-6">
      <div className="mb-16 text-center">
        <p className="text-gold text-[10px] tracking-[0.5em] uppercase mb-4">
          Work
        </p>
        <h1 className="font-cinzel text-4xl md:text-5xl text-stone-100 tracking-wide">
          Portfolio
        </h1>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-1.5 text-[10px] tracking-widest uppercase border transition-colors ${
              active === cat
                ? "border-gold text-gold"
                : "border-stone-800 text-stone-500 hover:border-stone-600 hover:text-stone-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry-style column layout */}
      <div className="columns-2 md:columns-3 gap-3 space-y-3">
        {filtered.map((piece) => (
          <div
            key={piece.id}
            className="break-inside-avoid group relative bg-ink-card border border-stone-800 overflow-hidden"
          >
            {/* Replace with <Image /> once photos are added to /public/portfolio/ */}
            <div
              className={`${piece.tall ? "aspect-[2/3]" : "aspect-square"} bg-gradient-to-br from-stone-900 to-stone-800 flex items-center justify-center`}
            >
              <span className="text-stone-700 text-[10px] tracking-wider uppercase">
                Add photo
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <p className="text-gold text-[9px] tracking-widest uppercase">
                {piece.category}
              </p>
              <p className="text-stone-200 text-xs mt-0.5">{piece.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center border-t border-stone-800 pt-12">
        <p className="text-stone-500 text-sm mb-4">
          See the latest work on Instagram
        </p>
        <a
          href="https://www.instagram.com/tattoosbypatrick"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] tracking-[0.25em] uppercase text-gold border-b border-gold/40 pb-0.5 hover:border-gold transition-colors"
        >
          @tattoosbypatrick →
        </a>
      </div>
    </div>
  );
}
