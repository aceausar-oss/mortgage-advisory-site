import Image from "next/image";
import Link from "next/link";

// Split-hero photo collage (mockup, Dec 2026): text and chat on the left, a staggered stack of rounded photos on the
// right, the last one fading into the background. Each photo shows WHO a product is for and links to its program page
// (crawlable). Photos are illustrations only, never presented as real clients. Desktop (lg+) shows the collage;
// phones and tablets get a swipeable row under the chat instead.

type Photo = { href: string; image: string; alt: string; who: string; position?: string };

const RETIRE: Photo = {
  href: "/loans/reverse-mortgage",
  image: "/images/retirement-couple.jpg",
  alt: "Smiling retired couple at home",
  who: "62 or older",
  position: "center 30%",
};
const BUY: Photo = {
  href: "/loans/purchase",
  image: "/images/first-home-family.jpg",
  alt: "Family holding keys in front of their new home with a sold sign",
  who: "First-time buyers",
};
const SELF: Photo = {
  href: "/loans/non-qm",
  image: "/images/self-employed-cafe.jpg",
  alt: "Small business owner working on a laptop in her cafe",
  who: "Self-employed",
};
const VA: Photo = {
  href: "/loans/va",
  image: "/images/loans/loan-va.jpg",
  alt: "Service member and family in front of their new home",
  who: "Veterans & military",
  position: "center 35%",
};
const EQUITY: Photo = {
  href: "/loans/heloc",
  image: "/images/loans/loan-heloc.jpg",
  alt: "Homeowner reviewing remodel plans with a contractor",
  who: "Homeowners",
};

function Tile({ p, aspect, className = "", fade = false }: { p: Photo; aspect: string; className?: string; fade?: boolean }) {
  return (
    <Link
      href={p.href}
      className={`group relative block overflow-hidden rounded-[1.5rem] shadow-[0_18px_40px_-24px_rgba(57,58,62,0.5)] transition duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className}`}
      style={fade ? { maskImage: "linear-gradient(to bottom, #000 35%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 35%, transparent 100%)" } : undefined}
    >
      <div className={`relative ${aspect}`}>
        <Image
          src={p.image}
          alt={p.alt}
          fill
          sizes="(min-width: 1024px) 340px, 240px"
          className="object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          style={p.position ? { objectPosition: p.position } : undefined}
        />
        <span
          className={`absolute left-3 ${fade ? "top-3" : "bottom-3"} rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-ink shadow-sm`}
        >
          {p.who} <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

// Desktop collage: two staggered columns, like a photo wall.
export function HeroSplitCollage() {
  return (
    <div aria-label="Who we help" role="group" className="hidden grid-cols-[1.15fr_1fr] items-start gap-4 lg:grid">
      <div className="flex flex-col gap-4 pt-6">
        <Tile p={RETIRE} aspect="aspect-[3/2]" className="ml-auto w-[82%]" />
        <Tile p={BUY} aspect="aspect-[4/3]" />
      </div>
      <div className="flex flex-col gap-4">
        <Tile p={SELF} aspect="aspect-[4/3]" className="w-[72%]" />
        <Tile p={VA} aspect="aspect-[1/1]" />
        <Tile p={EQUITY} aspect="aspect-[4/3]" className="ml-6 w-[62%]" fade />
      </div>
    </div>
  );
}

// Phones and tablets: the same photos in a swipeable row.
export function HeroSplitStrip() {
  return (
    <div className="lg:hidden">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-slate">Who we help</h2>
      <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 [scrollbar-width:none]">
        {[RETIRE, BUY, VA, EQUITY, SELF].map((p) => (
          <li key={p.href} className="w-52 shrink-0 snap-start sm:w-60">
            <Tile p={p} aspect="aspect-[4/3]" />
          </li>
        ))}
      </ul>
    </div>
  );
}
