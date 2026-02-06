// src/pages/Patiserie.tsx
import Header from "@/components/sections/Header";
import ProductCard from "@/components/sections/ProductCard";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

type Grup =
  | "Tort (kg)"
  | "Desert la pahar"
  | "Mini desert"
  | "Ecler & tarte"
  | "Special";

type Produs = {
  id: number;
  image: string;
  title: string;
  description: string;
  rating: number;
  price: number;
  group: Grup;
  badge?: "Popular" | "Nou";
};
const produse: Produs[] = [
  // ===================== TORTURI (KG) =====================
  {
    id: 1,
    image: "/images/patiserie/snickers.png",
    title: "Snickers",
    description:
      "Blat umed cu cacao, cremă pe bază de ganaj cu ciocolată neagră, caramel sărat, arahide și cheesecake cu ciocolată.",
    rating: 4.86,
    price: 380,
    group: "Tort (kg)",
    badge: "Popular",
  },
  {
    id: 2,
    image: "/images/patiserie/vanilie-zmeura.png",
    title: "Vanilie & zmeură",
    description:
      "Blat pufos cu vanilie, cremă mascarpone, inserție de zmeură și mousse fin de zmeură.",
    rating: 4.83,
    price: 350,
    group: "Tort (kg)",
  },
  {
    id: 3,
    image: "/images/patiserie/vanilie-caramela.png",
    title: "Vanilie & caramel sărat",
    description:
      "Blat pufos cu vanilie, cremă mascarpone și frișcă, cu adaos de caramel sărat.",
    rating: 4.79,
    price: 350,
    group: "Tort (kg)",
  },
  {
    id: 4,
    image: "/images/patiserie/red-velvet.png",
    title: "Red Velvet",
    description:
      "Blat roșu umed, cremă de brânză și inserție de vișină (zmeură sau căpșună la alegere).",
    rating: 4.88,
    price: 380,
    group: "Tort (kg)",
    badge: "Popular",
  },
  {
    id: 5,
    image: "/images/patiserie/spartak.png",
    title: "Spartak",
    description: "Blat subțire cu adaos de cacao, cu cremă fiartă fină.",
    rating: 4.72,
    price: 260,
    group: "Tort (kg)",
  },
  {
    id: 6,
    image: "/images/patiserie/spartak-ciocolata.png",
    title: "Spartak de ciocolată",
    description:
      "Blat subțire cu cacao, cremă fiartă fină și ciocolată (adaos: vișină sau zmeură).",
    rating: 4.77,
    price: 300,
    group: "Tort (kg)",
  },
  {
    id: 7,
    image: "/images/patiserie/visina-mascarpone.png",
    title: "Vișină – Mascarpone",
    description:
      "Blat umed ciocolatos, cremă mascarpone și frișcă, cu adaos de vișină.",
    rating: 4.81,
    price: 350,
    group: "Tort (kg)",
  },
  {
    id: 8,
    image: "/images/patiserie/oreo-tort.png",
    title: "Oreo",
    description: "Blat umed cu cacao, cremă de brânză și biscuiți Oreo.",
    rating: 4.8,
    price: 320,
    group: "Tort (kg)",
  },
  {
    id: 9,
    image: "/images/patiserie/napoleon.png",
    title: "Napoleon",
    description: "Foi fine, cremă fiartă clasică, textură crocantă și fină.",
    rating: 4.74,
    price: 280,
    group: "Tort (kg)",
  },
  {
    id: 10,
    image: "/images/patiserie/medovic-clasic.png",
    title: "Medovic clasic",
    description:
      "Blat subțire fin cu adaos de miere, cremă de smântână și frișcă.",
    rating: 4.73,
    price: 260,
    group: "Tort (kg)",
  },
  {
    id: 11,
    image: "/images/patiserie/medovic-caramel-arahide.png",
    title: "Medovic cu caramel sărat",
    description:
      "Blat subțire fin, cremă mascarpone și frișcă, cu adaos de caramel sărat și arahide.",
    rating: 4.85,
    price: 400,
    group: "Tort (kg)",
    badge: "Nou",
  },
  {
    id: 12,
    image: "/images/patiserie/smantanel.png",
    title: "Smântânel",
    description: "Foi subțiri foarte fine, cremă de smântână și frișcă.",
    rating: 4.7,
    price: 260,
    group: "Tort (kg)",
  },
  {
    id: 13,
    image: "/images/patiserie/caise-fructul-pasiunii.png",
    title: "Caise & fructul pasiunii",
    description:
      "Ganaj cu ciocolată neagră, cheesecake copt cu ciocolată, mousse de fructul pasiunii & mango, jeleu de caise.",
    rating: 4.9,
    price: 450,
    group: "Tort (kg)",
    badge: "Nou",
  },
  {
    id: 14,
    image: "/images/patiserie/fistic-mango-capsuna.png",
    title: "Fistic • Mango • Căpșună",
    description:
      "Blat de fistic, cremă mascarpone + cremă de brânză și pastă de fistic, mousse de mango și jeleu de căpșuni.",
    rating: 4.92,
    price: 450,
    group: "Tort (kg)",
    badge: "Popular",
  },
  {
    id: 15,
    image: "/images/patiserie/raffaello.png",
    title: "Raffaello",
    description:
      "Pandispan cu făină de migdale și fulgi de cocos, ganaj cu ciocolată albă și mascarpone, strat crocant, mousse de zmeură.",
    rating: 4.91,
    price: 450,
    group: "Tort (kg)",
  },
  {
    id: 16,
    image: "/images/patiserie/coacaza-lamaie.png",
    title: "Coacăză – lămâie",
    description:
      "Blat cu mac, cremă mascarpone + cremă de brânză, cheesecake copt de coacăză, mousse de coacăză, cremeux de lămâie & lime.",
    rating: 4.89,
    price: 450,
    group: "Tort (kg)",
  },

  // ===================== MINI DESERTURI =====================
  {
    id: 17,
    image: "/images/patiserie/inima-mousse.png",
    title: "Inimă mousse",
    description:
      "Mousse fin de ciocolată, inserție de zmeură și biscuit crocant cu făină de migdale.",
    rating: 4.74,
    price: 30,
    group: "Mini desert",
    badge: "Nou",
  },
  {
    id: 18,
    image: "/images/patiserie/zefre.png",
    title: "Zefre",
    description: "Aerate și fine, pe bază de piure de mere sau zmeură.",
    rating: 4.68,
    price: 20,
    group: "Mini desert",
  },
  {
    id: 19,
    image: "/images/patiserie/mini-pavlova.png",
    title: "Mini Pavlova",
    description: "Bezea aerată cu cremă cream cheese și inserție de fructe.",
    rating: 4.73,
    price: 22,
    group: "Mini desert",
    badge: "Popular",
  },
  {
    id: 20,
    image: "/images/patiserie/cupcake.png",
    title: "Cupcake",
    description: "Cupcake de vanilie cu gem de fructe și ganache de ciocolată.",
    rating: 4.66,
    price: 16,
    group: "Mini desert",
  },

  // ===================== DESERTURI LA PAHAR =====================
  {
    id: 21,
    image: "/images/patiserie/pahar-red-velvet.png",
    title: "Red Velvet (pahar)",
    description: "Red velvet cu cream cheese și inserție de zmeură.",
    rating: 4.7,
    price: 22,
    group: "Desert la pahar",
  },
  {
    id: 22,
    image: "/images/patiserie/pahar-napoleon.png",
    title: "Napoleon (pahar)",
    description: "Aluat fin și crocant, cremă fiartă și caramel.",
    rating: 4.69,
    price: 22,
    group: "Desert la pahar",
  },
  {
    id: 23,
    image: "/images/patiserie/pahar-panna-cotta.png",
    title: "Panna Cotta",
    description:
      "Panna cotta cremoasă din frișcă naturală cu mousse de fructe.",
    rating: 4.72,
    price: 22,
    group: "Desert la pahar",
  },
  {
    id: 24,
    image: "/images/patiserie/pahar-tiramisu.png",
    title: "Tiramisu",
    description:
      "Desert italian cu biscuiți Savoiardi, gust intens de cafea și mascarpone.",
    rating: 4.74,
    price: 22,
    group: "Desert la pahar",
    badge: "Popular",
  },
  {
    id: 25,
    image: "/images/patiserie/pahar-macarons.png",
    title: "Macarons",
    description:
      "Biscuiți din făină de migdale, cu diferite umpluturi pe bază de ganache.",
    rating: 4.63,
    price: 22,
    group: "Desert la pahar",
  },
  {
    id: 26,
    image: "/images/patiserie/pahar-cheesecake.png",
    title: "Cheesecake (pahar)",
    description: "Biscuiți crocanți, mousse aerat de cream cheese și fructe.",
    rating: 4.71,
    price: 22,
    group: "Desert la pahar",
  },
  {
    id: 27,
    image: "/images/patiserie/pahar-mini-cioco-mango.png",
    title: "Mini prăjitură Ciocolată – Mango",
    description:
      "Blat umed cu cacao, cremeux de mango și mousse de ciocolată cu lapte.",
    rating: 4.67,
    price: 16,
    group: "Desert la pahar",
  },
  {
    id: 28,
    image: "/images/patiserie/pahar-oreo-cheesecake.png",
    title: "Oreo Cheesecake (pahar)",
    description: "Blat de ciocolată, cream cheese și biscuiți Oreo.",
    rating: 4.72,
    price: 22,
    group: "Desert la pahar",
  },

  // ===================== ECLER & TARTE =====================
  {
    id: 29,
    image: "/images/patiserie/tarta-fructe.png",
    title: "Tartă cu fructe",
    description: "Tartă crocantă cu cremă fiartă și fructe proaspete.",
    rating: 4.66,
    price: 16,
    group: "Ecler & tarte",
  },
  {
    id: 30,
    image: "/images/patiserie/tarta-lamaie.png",
    title: "Tartă cu lămâie",
    description:
      "Tartă cu făină de migdale, strat crocant, cremeux de lămâie & portocală, bezea arsă.",
    rating: 4.74,
    price: 20,
    group: "Ecler & tarte",
    badge: "Nou",
  },
  {
    id: 31,
    image: "/images/patiserie/ecler-clasic.png",
    title: "Ecler clasic",
    description:
      "Aluat crocant umplut cu cremă fină de vanilie, decor ciocolată.",
    rating: 4.65,
    price: 16,
    group: "Ecler & tarte",
  },
  {
    id: 32,
    image: "/images/patiserie/ecler-snickers.png",
    title: "Ecler Snickers",
    description:
      "Cremă fină cu pastă de arahide, caramel sărat, nucă grecească și ciocolată cu lapte.",
    rating: 4.76,
    price: 22,
    group: "Ecler & tarte",
    badge: "Popular",
  },

  // ===================== SPECIAL =====================
  {
    id: 33,
    image: "/images/patiserie/inghetata-cheesecake.png",
    title: "Înghețată Cheesecake",
    description:
      "Cheesecake copt cu cremă de brânză și ciocolată neagră, învelit în ciocolată belgiană.",
    rating: 4.7,
    price: 25,
    group: "Special",
  },
  {
    id: 34,
    image: "/images/patiserie/profiterol.png",
    title: "Profiterol",
    description: "Aluat crocant umplut cu cremă fiartă.",
    rating: 4.61,
    price: 12,
    group: "Special",
  },
  {
    id: 35,
    image: "/images/patiserie/choux-a-la-creme.png",
    title: "Choux à la crème",
    description:
      "Aluat crocant, cremă plomBir (mascarpone), inserție de fructe.",
    rating: 4.66,
    price: 20,
    group: "Special",
  },
  {
    id: 36,
    image: "/images/patiserie/cake-pops.png",
    title: "Cake Pops",
    description: "Desert tip “kartoshka”, acoperit cu ciocolată belgiană.",
    rating: 4.62,
    price: 16,
    group: "Special",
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

export default function Patiserie() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Grup>("Tort (kg)");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Produs | null>(null);

  const openProduct = (p: Produs) => {
    setSelected(p);
    setOpen(true);
  };

  const closeProduct = () => {
    setOpen(false);
    setSelected(null);
  };
  const groups = useMemo(
    () =>
      [
        "Tort (kg)",
        "Desert la pahar",
        "Mini desert",
        "Ecler & tarte",
        "Special",
      ] as Grup[],
    [],
  );

  // search (global) + filtrare pe categorie selectată
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();

    return produse.filter((p) => {
      const matchGroup = p.group === filter;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);

      return matchGroup && matchQuery;
    });
  }, [query, filter]);

  return (
    <>
      <Header />

      <main className="relative min-h-screen">
        {/* bg */}
        <div className="absolute inset-0 bg-gradient-to-l from-pink-200/55 via-pink-100/35 to-white" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-16 -left-16 h-72 w-72 rounded-full bg-pink-300/25 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-pink-200/35 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-16">
          {/* header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <h1
                className="text-[34px] sm:text-[44px] leading-tight text-black"
                style={{ fontFamily: "cursive" }}
              >
                Patiserie
              </h1>
              <p className="mt-3 text-[14px] sm:text-[15px] text-black/65">
                Selecție de torturi (la kg), deserturi la pahar, mini deserturi,
                eclere și tarte — făcute cu ingrediente premium, proaspete
                zilnic la Cuptorul Dumitraș.
              </p>
            </div>

            {/* search */}
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="relative w-full sm:w-[340px]">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-black/45" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Caută în secțiunea curentă..."
                  className="w-full h-11 pl-11 pr-4 rounded-full bg-white/80 border border-black/10 shadow-sm outline-none text-[13px] text-black/70 placeholder:text-black/40 focus:border-black/20"
                />
              </div>
            </div>
          </div>

          {/* pills sus */}
          <div className="mt-6 flex flex-wrap gap-2">
            {groups.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={[
                  "h-10 px-5 rounded-full text-[12px] font-medium border shadow-sm transition",
                  filter === t
                    ? "bg-black text-white border-black/10"
                    : "bg-white/80 text-black/70 border-black/10 hover:bg-white",
                ].join(" ")}
              >
                {t}
              </button>
            ))}
          </div>

          {/* results row */}
          <div className="mt-6 flex items-center justify-between text-[12px] text-black/55">
            <span>
              {visible.length} produs{visible.length === 1 ? "" : "e"} găsite în{" "}
              {filter}
            </span>
            <span>Cuptorul Dumitraș • Prețuri în lei</span>
          </div>

          {/* grid */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visible.map((p) => (
              <div key={p.id} className="relative">
                <div className="absolute top-4 right-4 z-30 rounded-full bg-white/90 border border-black/10 px-3 py-1 text-[11px] font-semibold text-black/70 shadow-sm">
                  {p.price} lei
                </div>

                {p.badge && (
                  <div className="absolute top-4 left-4 z-30">
                    <BadgePill badge={p.badge} />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => openProduct(p)}
                  className="block text-left w-full focus:outline-none"
                >
                  <ProductCard
                    image={p.image}
                    title={p.title}
                    description={p.description}
                    rating={p.rating}
                    ctaVariant="dark"
                  />
                </button>
              </div>
            ))}
          </div>

          {/* empty state */}
          {visible.length === 0 && (
            <div className="mt-10 rounded-[22px] border border-black/10 bg-white/70 p-8 text-center text-black/60">
              Nu am găsit produse. Încearcă alt cuvânt sau schimbă secțiunea.
            </div>
          )}
        </div>
        {open && selected && (
          <div
            className="fixed inset-0 z-[999] flex items-center justify-center px-4"
            onClick={closeProduct}
          >
            {/* backdrop */}
            <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" />

            {/* modal */}
            <div
              className="relative w-full max-w-3xl rounded-[28px] bg-white/90 border border-black/10 shadow-[0_30px_80px_rgba(0,0,0,0.35)] overflow-hidden animate-[pop_180ms_ease-out]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* close */}
              <button
                type="button"
                onClick={closeProduct}
                className="absolute top-4 right-4 z-20 h-10 w-10 rounded-full bg-white/80 border border-black/10 text-black/70 hover:bg-white transition grid place-items-center"
                aria-label="Închide"
              >
                ✕
              </button>

              <div className="p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  {/* image */}
                  <div className="rounded-[22px] bg-white border border-black/10 shadow-sm overflow-hidden">
                    <img
                      src={selected.image}
                      alt={selected.title}
                      className="w-full h-[260px] md:h-[320px] object-cover"
                    />
                  </div>

                  {/* details */}
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-[22px] md:text-[26px] font-semibold text-black">
                          {selected.title}
                        </h3>
                        <p className="mt-2 text-[13px] md:text-[14px] text-black/60">
                          {selected.group}
                        </p>
                      </div>

                      <div className="shrink-0 rounded-full bg-white border border-black/10 px-4 py-2 text-[13px] font-semibold text-black/70 shadow-sm">
                        {selected.price} lei
                      </div>
                    </div>

                    {selected.badge && (
                      <div className="mt-4">
                        <BadgePill badge={selected.badge} />
                      </div>
                    )}

                    <p className="mt-4 text-[14px] md:text-[15px] text-black/70 leading-relaxed">
                      {selected.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between">
                      <div className="text-[13px] text-black/55">
                        Rating:{" "}
                        <span className="font-semibold text-black/70">
                          {selected.rating.toFixed(2)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={closeProduct}
                        className="h-10 px-5 rounded-full bg-black text-white text-[12px] font-medium shadow-sm hover:bg-black/90 transition"
                      >
                        Închide
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* keyframes */}
            <style>{`
      @keyframes pop {
        from { transform: translateY(10px) scale(.96); opacity: 0; }
        to   { transform: translateY(0) scale(1); opacity: 1; }
      }
    `}</style>
          </div>
        )}
      </main>
    </>
  );
}
