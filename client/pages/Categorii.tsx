// src/pages/Categorii.tsx
import Header from "@/components/sections/Header"; // 🔴 ajustează path-ul dacă e diferit
import { Link } from "react-router-dom";
import { CakeSlice, HeartHandshake, Sparkles, ArrowRight } from "lucide-react";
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
  badge: Badge;
};

const categories: Category[] = [
  {
    title: "Tort la comandă",
    subtitle: "Arome • Greutate • Mesaj & design",
    details:
      "Vrei ceva unic? Alege gustul, greutatea și stilul, sau trimite o poză cu modelul dorit. Îți propunem variante și realizăm tortul exact cum îți imaginezi.",
    count: 32,
    to: "/categorii/torturi-la-comanda",
    image: "/images/cat-custom.png",
    Icon: CakeSlice,
    badge: "Popular",
  },
  {
    title: "Tort pentru nunți",
    subtitle: "Elegant • Pe etaje • Decor premium",
    details:
      "Modele clasice și moderne pentru ziua cea mare. Personalizăm culorile, florile, topper-ul și decorul, ca să se potrivească perfect cu tema nunții.",
    count: 18,
    to: "/categorii/torturi-nunti",
    image: "/images/cat-wedding.png",
    Icon: HeartHandshake,
    badge: "Popular",
  },
  {
    title: "Tort pentru cumătrii",
    subtitle: "Delicat • Tematic • Perfect pentru eveniment",
    details:
      "Torturi gingașe, cu decor pastel și detalii fine. Alegi aroma și mesajul, iar noi îți facem un design care arată superb în poze.",
    count: 24,
    to: "/categorii/torturi-cumatrie",
    image: "/images/cat-baptism.png",
    Icon: Sparkles,
    badge: "Nou",
  },
];

function BadgePill({ badge }: { badge: Badge }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur border border-black/10 px-3 py-1.5 text-[11px] font-semibold text-black/70 shadow-sm">
      {badge === "Popular" ? (
        <span className="inline-flex h-2 w-2 rounded-full bg-rose-500" />
      ) : (
        <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
      )}
      {badge}
    </div>
  );
}

export default function Categorii() {
  return (
    <>
      {/* 🔝 HEADER */}
      <Header />

      {/* PAGE */}
      <main className="relative min-h-screen">
        {/* bg */}
        <div className="absolute inset-0 bg-gradient-to-l from-pink-200/55 via-pink-100/35 to-white" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-16 -left-16 h-72 w-72 rounded-full bg-pink-300/25 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-pink-200/35 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-16">
          {/* header text */}
          <div className="mb-10 max-w-2xl">
            <h1
              className="text-[34px] sm:text-[44px] leading-tight text-black"
              style={{ fontFamily: "cursive" }}
            >
              Categorii de torturi
            </h1>
            <p className="mt-3 text-[14px] sm:text-[15px] text-black/65">
              Alege categoria potrivită și vezi modele disponibile. Toate
              torturile pot fi personalizate după gust, greutate și tematică.
            </p>
          </div>

          {/* grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {categories.map(
              ({ title, subtitle, details, count, to, image, Icon, badge }) => (
                <Link
                  key={title}
                  to={to}
                  className="group relative h-[600px] rounded-[30px] border border-black/10 bg-white/65 backdrop-blur-md shadow-[0_22px_70px_rgba(0,0,0,0.12)] overflow-hidden transition hover:shadow-[0_36px_120px_rgba(0,0,0,0.18)]"
                >
                  {/* imagine */}
                  <div className="relative h-[360px] overflow-hidden">
                    <img
                      src={image}
                      alt={title}
                      draggable={false}
                      className="h-[120%] w-full object-contain transition-transform duration-700 ease-out group-hover:-translate-y-6 group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* top-left */}
                    <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur border border-black/10 px-3 py-2 shadow-sm">
                      <div className="h-9 w-9 rounded-full bg-white border border-black/10 flex items-center justify-center">
                        <Icon className="h-5 w-5 text-black/70" />
                      </div>
                      <span className="text-[12px] font-medium text-black/70">
                        {count} modele
                      </span>
                    </div>

                    {/* top-right */}
                    <div className="absolute top-5 right-5">
                      <BadgePill badge={badge} />
                    </div>
                  </div>

                  {/* content */}
                  <div className="p-7 flex flex-col h-[240px]">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-[16px] font-semibold text-black/85">
                          {title}
                        </h3>
                        <p className="mt-2 text-[13px] text-black/55">
                          {subtitle}
                        </p>
                      </div>

                      <div className="h-11 w-11 rounded-full bg-white border border-black/10 shadow-sm flex items-center justify-center transition group-hover:translate-x-1">
                        <ArrowRight className="h-5 w-5 text-black/70" />
                      </div>
                    </div>

                    <p className="mt-4 text-[13px] leading-relaxed text-black/60 line-clamp-5">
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
                        Consultanță design
                      </span>
                    </div>
                  </div>
                </Link>
              ),
            )}
          </div>
        </div>
      </main>
    </>
  );
}
