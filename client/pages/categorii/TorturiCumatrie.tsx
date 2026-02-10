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

const produseCumatrie: Produs[] = [
  {
    id: 1,
    image: "/images/patiserie/vanilie-zmeura.png",
    title: "Cumătrie Vanilla Dream",
    description:
      "Tort delicat cu vanilie, mousse de zmeură și decor pastel, perfect pentru eveniment.",
    rating: 4.88,
    price: 950,
    badge: "Popular",
  },
  {
    id: 2,
    image: "/images/patiserie/fistic-mango-capsuna.png",
    title: "Baby Fistic & Mango",
    description:
      "Blat de fistic, mousse de mango și jeleu de căpșuni, decor tematic pentru copii.",
    rating: 4.9,
    price: 1100,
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

export default function TorturiCumatrie() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return produseCumatrie.filter(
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

        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-16">
          <h1
            className="text-[34px] sm:text-[44px] text-black"
            style={{ fontFamily: "cursive" }}
          >
            Torturi pentru cumătrii
          </h1>

          <p className="mt-3 text-[15px] text-black/65 max-w-2xl">
            Torturi gingașe, culori pastel, decor tematic pentru un eveniment
            plin de emoție.
          </p>

          <div className="mt-6 relative w-full sm:w-[340px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-black/45" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Caută modele..."
              className="w-full h-11 pl-11 pr-4 rounded-full bg-white/80 border border-black/10 shadow-sm outline-none text-[13px]"
            />
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <div key={p.id} className="relative">
                <div className="absolute top-4 right-4 z-30 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold">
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
        </div>
      </main>
    </>
  );
}
