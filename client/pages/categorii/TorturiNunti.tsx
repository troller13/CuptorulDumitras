import Header from "@/components/sections/Header";
import ProductCard from "@/components/sections/ProductCard";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

type Produs = {
  id: number;
  image: string;
  title: string;
  description: string;
  rating: number;
  price: number;
  badge?: "Popular" | "Nou";
};

const produseNunti: Produs[] = [
  {
    id: 1,
    image: "/images/patiserie/red-velvet.png",
    title: "Wedding Classic",
    description: "Tort elegant pe etaje, cream cheese și inserție de fructe.",
    rating: 4.9,
    price: 1200,
    badge: "Popular",
  },
  {
    id: 2,
    image: "/images/patiserie/raffaello.png",
    title: "White Raffaello",
    description: "Cocos, ciocolată albă, mousse de zmeură. Decor premium.",
    rating: 4.88,
    price: 1450,
    badge: "Nou",
  },
];

function BadgePill({ badge }: { badge: NonNullable<Produs["badge"]> }) {
  const isPopular = badge === "Popular";
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-white/90 border border-black/10 px-3 py-1 text-[11px] font-semibold text-black/70 shadow-sm">
      <span
        className={[
          "inline-flex h-2 w-2 rounded-full",
          isPopular ? "bg-rose-500" : "bg-emerald-500",
        ].join(" ")}
      />
      {badge}
    </div>
  );
}

export default function TorturiNunti() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return produseNunti.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <>
      <Header />

      <main className="relative min-h-screen">
        <div className="absolute inset-0 bg-gradient-to-l from-pink-200/55 via-pink-100/35 to-white" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-16 -left-16 h-72 w-72 rounded-full bg-pink-300/25 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-pink-200/35 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <h1
                className="text-[34px] sm:text-[44px] leading-tight text-black"
                style={{ fontFamily: "cursive" }}
              >
                Torturi pentru nunți
              </h1>
              <p className="mt-3 text-[14px] sm:text-[15px] text-black/65">
                Modele elegante pe etaje, decor premium, gusturi echilibrate —
                adaptăm fiecare tort după tematică, culori și număr de porții.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative w-full sm:w-[340px]">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-black/45" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Caută modele..."
                  className="w-full h-11 pl-11 pr-4 rounded-full bg-white/80 border border-black/10 shadow-sm outline-none text-[13px] text-black/70 placeholder:text-black/40 focus:border-black/20"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-[12px] text-black/55">
            <span>
              {filtered.length} model{filtered.length === 1 ? "" : "e"} găsite
            </span>
            <span>Cuptorul Dumitraș • Prețuri orientative</span>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <div key={p.id} className="relative">
                <div className="absolute top-4 right-4 z-30 rounded-full bg-white/90 border border-black/10 px-3 py-1 text-[11px] font-semibold text-black/70 shadow-sm">
                  {p.price} lei
                </div>

                {p.badge && (
                  <div className="absolute top-4 left-4 z-30">
                    <BadgePill badge={p.badge} />
                  </div>
                )}

                <ProductCard
                  image={p.image}
                  title={p.title}
                  description={p.description}
                  rating={p.rating}
                  ctaVariant="dark"
                />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="mt-10 rounded-[22px] border border-black/10 bg-white/70 p-8 text-center text-black/60">
              Nu am găsit modele. Încearcă alt cuvânt.
            </div>
          )}
        </div>
      </main>
    </>
  );
}
