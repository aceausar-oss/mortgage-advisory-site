import Image from "next/image";
import Link from "next/link";

// Hero photos, 3-photo mockup (Dec 2026): one photo on each side of the headline and one peeking out from behind the
// chat box. Each shows WHO a product is for and WHY, and links to its program page (crawlable). Photos are
// illustrations only, never presented as real clients. Desktop (xl+) only; phones get a 3-photo row under the chat.

type Photo = { href: string; image: string; alt: string; who: string; why: string; position?: string };

export const PHOTOS = {
  retire: {
    href: "/loans/reverse-mortgage",
    image: "/images/retirement-couple.jpg",
    alt: "Smiling retired couple at home",
    who: "62 or older",
    why: "Stay in the home you love",
    position: "center 30%",
  },
  buy: {
    href: "/loans/purchase",
    image: "/images/first-home-family.jpg",
    alt: "Family holding keys in front of their new home with a sold sign",
    who: "First-time buyers",
    why: "Get the keys to your first home",
  },
  equity: {
    href: "/loans/heloc",
    image: "/images/loans/loan-heloc.jpg",
    alt: "Homeowner reviewing remodel plans with a contractor",
    who: "Homeowners",
    why: "Fund a remodel",
  },
} satisfies Record<string, Photo>;

export function PhotoCard({ p, className = "", aspect = "aspect-[4/3]" }: { p: Photo; className?: string; aspect?: string }) {
  return (
    <Link
      href={p.href}
      className={`group block overflow-hidden rounded-[1.75rem] bg-white shadow-[0_22px_45px_-22px_rgba(57,58,62,0.5)] ring-4 ring-white transition duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className}`}
    >
      <div className={`relative ${aspect}`}>
        <Image
          src={p.image}
          alt={p.alt}
          fill
          sizes="(min-width: 1280px) 280px, 240px"
          className="object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          style={p.position ? { objectPosition: p.position } : undefined}
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-3 text-left">
          <span className="inline-block rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-brand-ink">
            {p.who}
          </span>
          <span className="mt-1.5 block text-sm font-semibold leading-snug text-white drop-shadow">
            {p.why} <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

// The two photos beside the headline. Positioned against the hero's wide container; hidden below xl.
export function HeadlinePhotos() {
  return (
    <>
      <div className="absolute left-4 top-8 hidden w-[clamp(170px,14vw,230px)] -rotate-3 xl:block 2xl:left-10">
        <PhotoCard p={PHOTOS.retire} aspect="aspect-[4/5]" />
      </div>
      <div className="absolute right-4 top-20 hidden w-[clamp(170px,14vw,230px)] rotate-3 xl:block 2xl:right-10">
        <PhotoCard p={PHOTOS.buy} aspect="aspect-[4/5]" />
      </div>
    </>
  );
}

// The photo tucked behind the chat box: sits under it (z-0) and peeks out past its lower-left edge, label showing.
export function ChatPeekPhoto() {
  return (
    <div className="absolute -left-48 top-6 z-0 hidden w-56 -rotate-6 xl:block">
      <PhotoCard p={PHOTOS.equity} />
    </div>
  );
}

// Phones and tablets: the same 3 photos in a swipeable row.
export function HeroPhotoStrip() {
  return (
    <div className="xl:hidden">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-slate">Who we help</h2>
      <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:justify-center sm:px-6 [scrollbar-width:none]">
        {[PHOTOS.retire, PHOTOS.equity, PHOTOS.buy].map((p) => (
          <li key={p.href} className="w-56 shrink-0 snap-start sm:w-60">
            <PhotoCard p={p} className="ring-2" />
          </li>
        ))}
      </ul>
    </div>
  );
}
