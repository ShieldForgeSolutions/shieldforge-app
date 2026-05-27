import Link from "next/link";

const navLinks: [string, string][] = [
  ["/portfolio", "Portfolio"],
  ["/about", "About"],
  ["/pricing", "Pricing"],
  ["/booking", "Book Now"],
];

export default function Footer() {
  return (
    <footer className="border-t border-stone-800 bg-ink-light mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="font-cinzel text-gold tracking-widest text-sm uppercase">
          Tattoos by Patrick
        </p>

        <nav className="flex flex-wrap justify-center gap-6 text-xs tracking-widest uppercase text-stone-500">
          {navLinks.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="hover:text-stone-300 transition-colors"
            >
              {label}
            </Link>
          ))}
          <a
            href="https://www.instagram.com/tattoosbypatrick"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-stone-300 transition-colors"
          >
            Instagram
          </a>
        </nav>

        <p className="text-xs text-stone-700">
          © {new Date().getFullYear()} Tattoos by Patrick
        </p>
      </div>
    </footer>
  );
}
