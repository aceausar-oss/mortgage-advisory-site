import Image from "next/image";
import Link from "next/link";

// Hero photo collage (mockup, Dec 2026): rounded photo tiles framing the chat box, each showing WHO a product is for
// and WHY they'd want it. Every tile is a real link to its program page (crawlable). Photos are illustrations only,
// never presented as real clients. Desktop (xl+): two staggered columns beside the chat. Smaller screens: a swipeable
// row under the chat box.

type Tile = {
  href: string;
  image: string;
  alt: string;
  who: string;
  why: string;
  shape: string;
  nudge: string;
  position?: string;
};

export const LEFT_TILES: Tile[] = [
  {
    href: "/loans/reverse-mortgage",
    image: "/images/retirement-couple.jpg",
    alt: "Smiling retired couple at home",
    who: "62 or older",
    why: "Stay in the home you love",
    shape: "aspect-[16/11]",
    nudge: "xl:ml-auto xl:w-[88%]",
    position: "center 30%",
  },
  {
    href: "/loans/heloc",
    image: "/images/loans/loan-heloc.jpg",
    alt: "Homeowner reviewing remodel plans with a contractor",
    who: "Homeowners",
    why: "Remodel, keep your low rate",
    shape: "aspect-[16/11]",
    nudge: "xl:w-[78%]",
  },
  {
    href: "/loans/non-qm",
    image: "/images/self-employed-cafe.jpg",
    alt: "Small business owner working on a laptop in her cafe",
    who: "Self-employed",
    why: "Use bank statements",
    shape: "aspect-[16/10]",
    nudge: "xl:ml-auto xl:w-[70%] xl:opacity-90",
  },
];

export const RIGHT_TILES: Tile[] = [
  {
    href: "/loans/purchase",
    image: "/images/first-home-family.jpg",
    alt: "Family holding keys in front of their new home with a sold sign",
    who: "First-time buyers",
    why: "Get the keys to your first home",
    shape: "aspect-[16/11]",
    nudge: "xl:w-[80%]",
  },
  {
    href: "/loans/va",
    image: "/images/loans/loan-va.jpg",
    alt: "Service member and family in front of their new home",
    who: "Veterans & military",
    why: "Use the VA benefit you earned",
    shape: "aspect-[16/11]",
    nudge: "xl:ml-auto xl:w-[90%]",
    position: "center 35%",
  },
  {
    href: "/loans/dscr",
    image: "/images/loans/loan-dscr.jpg",
    alt: "Real estate investor holding keys in front of a rental home",
    who: "Investors",
    why: "Qualify on the rent",
    shape: "aspect-[16/10]",
    nudge: "xl:w-[72%] xl:opacity-90",
    position: "center 30%",
  },
];

function TileCard({ t, className = "" }: { t: Tile; className?: string }) {
  return (
    <Link
      href={t.href}
      className={`group relative block overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_40px_-22px_rgba(57,58,62,0.45)] ring-1 ring-white/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-22px_rgba(57,58,62,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className}`}
    >
      <div className={`relative ${t.shape}`}>
        <Image
          src={t.image}
          alt={t.alt}
          fill
          sizes="(min-width: 1280px) 300px, 240px"
          className="object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          style={t.position ? { objectPosition: t.position } : undefined}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-3 text-left">
          <span className="inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-ink">
            {t.who}
          </span>
          <span className="mt-1.5 flex items-center gap-1 text-sm font-semibold leading-snug text-white drop-shadow">
            {t.why}
            <span
              aria-hidden="true"
              className="transition group-hover:translate-x-0.5 motion-reduce:transition-none"
            >
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

// One side column, desktop only.
export function HeroCollageColumn({
  tiles,
  side,
}: {
  tiles: Tile[];
  side: "left" | "right";
}) {
  return (
    <ul
      aria-label={side === "left" ? "Who we help" : "Who we help (continued)"}
      className={`hidden flex-col gap-4 xl:flex ${side === "right" ? "pt-14" : "pt-0"}`}
    >
      {tiles.map((t) => (
        <li key={t.href} className={t.nudge}>
          <TileCard t={t} />
        </li>
      ))}
    </ul>
  );
}

// Swipeable row for phones and tablets (hidden on xl, where the side columns show).
export function HeroCollageStrip() {
  const all = [
    LEFT_TILES[0],
    RIGHT_TILES[0],
    LEFT_TILES[1],
    RIGHT_TILES[1],
    LEFT_TILES[2],
    RIGHT_TILES[2],
  ];
  return (
    <div className="xl:hidden">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-slate">
        Who we help
      </h2>
      <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 [scrollbar-width:none]">
        {all.map((t) => (
          <li key={t.href} className="w-56 shrink-0 snap-start sm:w-64">
            <TileCard t={{ ...t, shape: "aspect-[4/3]" }} />
          </li>
        ))}
      </ul>
    </div>
  );
}
