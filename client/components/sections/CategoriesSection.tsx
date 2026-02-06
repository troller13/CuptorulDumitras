"use client";

import { Link } from "react-router-dom";
import {
  CakeSlice,
  HeartHandshake,
  Sparkles,
  ArrowRight,
  Flame,
} from "lucide-react";
import type { ComponentType } from "react";

type IconType = ComponentType<{ className?: string }>;

type Badge = "Popular" | "Nou";

type Category = {
  title: string;
  subtitle: string;
  details: string;
  count: number;
  to: string;
  image: string;
  Icon: IconType;
  accent: string;
  badge: Badge;
};

const categories: Category[] = [
  {
    title: "Tort pentru nunți",
    subtitle: "Elegant • Pe etaje • Decor premium",
    details:
      "Modele clasice și moderne, perfect echilibrate ca gust și aspect.",
    count: 18,
    to: "/categorii/torturi-nunti",
    image: "/images/cat-wedding.jpg",
    Icon: HeartHandshake,
    accent: "from-pink-200/70 via-white/40 to-white",
    badge: "Popular",
  },
  {
    title: "Tort pentru cumătrii",
    subtitle: "Delicat • Tematic • Perfect pentru eveniment",
    details: "Torturi gingașe cu decor tematic, culori pastel și detalii fine.",
    count: 24,
    to: "/categorii/torturi-cumatrie",
    image: "/images/cat-baptism.jpg",
    Icon: Sparkles,
    accent: "from-amber-200/70 via-white/40 to-white",
    badge: "Nou",
  },
  {
    title: "Tort la comandă",
    subtitle: "Arome • Greutate • Mesaj & design",
    details:
      "Vrei ceva unic? Spune-ne ideea ta (sau trimite o poză), alege gustul și greutatea.",
    count: 32,
    to: "/categorii/torturi-la-comanda",
    image: "/images/cat-custom.jpg",
    Icon: CakeSlice,
    accent: "from-rose-200/70 via-white/40 to-white",
    badge: "Popular",
  },
];

function BadgePill({ badge }: { badge: Badge }) {
  const isPopular = badge === "Popular";
  return (
    <div
      className={[
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold border shadow-sm",
        isPopular
          ? "bg-white/85 border-black/10 text-black/75"
          : "bg-white/85 border-black/10 text-black/75",
      ].join(" ")}
    >
      {isPopular ? (
        <Flame className="h-4 w-4 text-rose-500" />
      ) : (
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
      )}
      {badge}
    </div>
  );
}

export default function CategoriesSection() {
  return (
    <section className="relative py-20 px-6">
      {/* background */}
      <div className="absolute inset-0 bg-gradient-to-l from-pink-200/55 via-pink-100/35 to-white" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-16 -left-16 h-72 w-72 rounded-full bg-pink-300/25 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-pink-200/35 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* heading */}
        <div className="mb-10 max-w-2xl">
          <h2
            className="text-[30px] sm:text-[40px] leading-tight text-black"
            style={{ fontFamily: "cursive" }}
          >
            Categorii de torturi
          </h2>
          <p className="mt-2 text-[14px] sm:text-[15px] text-black/65">
            Alege categoria potrivită și vezi modele, descrieri și opțiuni de
            personalizare. Fiecare tort poate fi adaptat după gust, greutate și
            tematică.
          </p>
        </div>

        {/* grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {categories.map(
            ({
              title,
              subtitle,
              details,
              count,
              to,
              image,
              Icon,
              accent,
              badge,
            }) => (
              <Link
                key={title}
                to={to}
                className="group relative h-[600px] rounded-[30px] border border-black/10 bg-white/65 backdrop-blur-md shadow-[0_22px_70px_rgba(0,0,0,0.12)] overflow-hidden transition hover:shadow-[0_36px_120px_rgba(0,0,0,0.18)]"
              >
                {/* IMAGE (mai înaltă) */}
                <div className="relative h-[345px] overflow-hidden">
                  {/* Parallax hover */}
                  <img
                    src={image}
                    alt={title}
                    draggable={false}
                    className="h-[120%] w-full object-cover translate-y-0 scale-[1.02] transition-transform duration-700 ease-out group-hover:-translate-y-6 group-hover:scale-[1.06]"
                  />

                  {/* overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent" />
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-[0.35]`}
                  />

                  {/* top-left: icon + count */}
                  <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/85 backdrop-blur border border-black/10 px-3 py-2 shadow-sm">
                    <div className="h-9 w-9 rounded-full bg-white border border-black/10 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-black/70" />
                    </div>
                    <span className="text-[12px] font-medium text-black/70">
                      {count} modele
                    </span>
                  </div>

                  {/* top-right: badge */}
                  <div className="absolute top-5 right-5">
                    <BadgePill badge={badge} />
                  </div>
                </div>

                {/* CONTENT (mai mult scris) */}
                <div className="p-7 flex flex-col h-[255px]">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-[16px] sm:text-[17px] font-semibold text-black/85 line-clamp-1">
                        {title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-black/55">
                        {subtitle}
                      </p>
                    </div>

                    <div className="shrink-0 h-11 w-11 rounded-full bg-white border border-black/10 shadow-sm flex items-center justify-center transition group-hover:translate-x-1">
                      <ArrowRight className="h-5 w-5 text-black/70" />
                    </div>
                  </div>

                  <p className="mt-4 text-[13px] leading-[1.55] text-black/60 line-clamp-4">
                    {details}
                  </p>

                  <div className="mt-auto pt-5 flex flex-wrap gap-2">
                    <span className="rounded-full bg-black/5 border border-black/10 px-3 py-1 text-[11px] text-black/60">
                      Personalizare
                    </span>
                    <span className="rounded-full bg-black/5 border border-black/10 px-3 py-1 text-[11px] text-black/60">
                      Ingrediente premium
                    </span>
                    <span className="rounded-full bg-black/5 border border-black/10 px-3 py-1 text-[11px] text-black/60">
                      Design pentru eveniment
                    </span>
                  </div>
                </div>

                <div className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-pink-300/30 blur-3xl opacity-0 group-hover:opacity-100 transition" />
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
