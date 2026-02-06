// src/pages/Placintaria.tsx
import Header from "@/components/sections/Header";
import ProductCard from "@/components/sections/ProductCard";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

type Product = {
  id: number;
  image: string;
  title: string;
  description: string;
  rating: number;
  tag: "Sărat" | "Dulce";
};

const placinte: Product[] = [
  {
    id: 1,
    image: "/images/placinta-branza.png",
    title: "Plăcintă cu brânză",
    description:
      "Foi subțiri, rumenite, cu umplutură cremoasă de brânză. Gust clasic, făcut ca acasă.",
    rating: 4.82,
    tag: "Sărat",
  },
  {
    id: 2,
    image: "/images/placinta-cartofi.png",
    title: "Plăcintă cu cartofi",
    description:
      "Umplutură generoasă de cartofi bine asezonați, în foi fragede și aurii.",
    rating: 4.71,
    tag: "Sărat",
  },
  {
    id: 3,
    image: "/images/placinta-varza.png",
    title: "Plăcintă cu varză",
    description:
      "Varză călită aromată, învelită în foi subțiri, perfect rumenite.",
    rating: 4.69,
    tag: "Sărat",
  },
  {
    id: 4,
    image: "/images/placinta-ciuperci.png",
    title: "Plăcintă cu ciuperci",
    description:
      "Ciuperci fragede cu verdeață și condimente, într-o plăcintă fragedă și sățioasă.",
    rating: 4.66,
    tag: "Sărat",
  },
  {
    id: 5,
    image: "/images/placinta-mere.png",
    title: "Plăcintă cu mere",
    description:
      "Mere caramelizate, scorțișoară și foi crocante. Desertul perfect pentru orice moment.",
    rating: 4.86,
    tag: "Dulce",
  },
  {
    id: 6,
    image: "/images/placinta-visine.png",
    title: "Plăcintă cu vișine",
    description:
      "Vișine aromate, ușor acrișoare, echilibrate cu un aluat fraged și rumen.",
    rating: 4.78,
    tag: "Dulce",
  },
  {
    id: 7,
    image: "/images/placinta-dovleac.png",
    title: "Plăcintă cu dovleac",
    description:
      "Dovleac dulce și parfumat, cu note de scorțișoară, în foi fine și crocante.",
    rating: 4.74,
    tag: "Dulce",
  },
  {
    id: 8,
    image: "/images/placinta-ciocolata.png",
    title: "Plăcintă cu ciocolată",
    description:
      "Umplutură cremoasă de ciocolată, pentru cei care vor ceva intens și decadent.",
    rating: 4.73,
    tag: "Dulce",
  },
];

export default function Placintaria() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"Toate" | "Dulce" | "Sărat">("Toate");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return placinte.filter((p) => {
      const matchFilter = filter === "Toate" ? true : p.tag === filter;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });
  }, [query, filter]);

  return (
    <>
      <Header />

      <main className="relative min-h-screen">
        {/* bg */}
        <div className="absolute inset-0 bg-gradient-to-l from-amber-200/55 via-orange-100/35 to-white" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-16 -left-16 h-72 w-72 rounded-full bg-amber-300/25 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-orange-200/35 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-16">
          {/* header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <h1
                className="text-[34px] sm:text-[44px] leading-tight text-black"
                style={{ fontFamily: "cursive" }}
              >
                Plăcintăria
              </h1>
              <p className="mt-3 text-[14px] sm:text-[15px] text-black/65">
                Plăcinte de casă, dulci și sărate, cu foi subțiri și umpluturi
                generoase. Alege preferatele tale — proaspete zilnic.
              </p>
            </div>

            {/* controls */}
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative w-full sm:w-[320px]">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-black/45" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Caută o plăcintă (mere, brânză, vișine...)"
                  className="w-full h-11 pl-11 pr-4 rounded-full bg-white/80 border border-black/10 shadow-sm outline-none text-[13px] text-black/70 placeholder:text-black/40 focus:border-black/20"
                />
              </div>

              <div className="flex gap-2">
                {(["Toate", "Sărat", "Dulce"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilter(t)}
                    className={[
                      "h-11 px-5 rounded-full text-[12px] font-medium border shadow-sm transition",
                      filter === t
                        ? "bg-black text-white border-black/10"
                        : "bg-white/80 text-black/70 border-black/10 hover:bg-white",
                    ].join(" ")}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* results */}
          <div className="mt-8 flex items-center justify-between text-[12px] text-black/55">
            <span>
              {filtered.length} produs{filtered.length === 1 ? "" : "e"} găsite
            </span>
            <span>Cuptorul Dumitraș • Proaspăt zilnic</span>
          </div>

          {/* grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <div key={p.id} className="relative">
                {/* tag pill */}
                <div className="absolute top-4 left-4 z-30 rounded-full bg-white/90 border border-black/10 px-3 py-1 text-[11px] font-medium text-black/70 shadow-sm">
                  {p.tag}
                </div>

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

          {/* empty state */}
          {filtered.length === 0 && (
            <div className="mt-10 rounded-[22px] border border-black/10 bg-white/70 p-8 text-center text-black/60">
              Nu am găsit produse pentru căutarea ta. Încearcă alt cuvânt sau
              schimbă filtrul.
            </div>
          )}
        </div>
      </main>
    </>
  );
}
