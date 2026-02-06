import { ChevronRight } from "lucide-react";
import ProductCard from "@/components/sections/ProductCard";

type Tort = {
  id: number;
  image: string;
  title: string;
  description: string;
  rating: number;

  ctaVariant?: "dark" | "light";
};

const sampleTorturi: Tort[] = [
  {
    id: 1,
    image: "/images/cake1.png",
    title: "Tort „Berry Bliss”",
    description:
      "Blat pufos de vanilie, cremă fină și căpșuni proaspete. Echilibrul perfect între dulce și fresh — ideal pentru aniversări.",
    rating: 4.78,
    ctaVariant: "dark",
  },
  {
    id: 2,
    image: "/images/cake2.png",
    title: "Tort „Choco Velvet”",
    description:
      "Ciocolată intensă, cremă catifelată și glazură lucioasă. Un tort elegant pentru iubitorii de cacao adevărată.",
    rating: 4.63,
    ctaVariant: "light",
  },
  {
    id: 3,
    image: "/images/cake3.png",
    title: "Tort „Vanilla Cloud”",
    description:
      "Blat aerat, cremă de vanilie și note fine de caramel. Un gust clasic, delicat, potrivit pentru orice moment.",
    rating: 4.84,
    ctaVariant: "light",
  },
];

type Props = { variant?: "normal" | "overlay" };

export default function FeaturedCakesSection({ variant = "normal" }: Props) {
  const isOverlay = variant === "overlay";

  return (
    <section className={`relative ${isOverlay ? "" : "pt-10 pb-6"}`}>
      <div className={isOverlay ? "px-8" : "max-w-7xl mx-auto px-8"}>
        <div className="relative">
          {/* decor sus stânga */}
          <img
            src="/images/slice.png"
            alt=""
            className="pointer-events-none absolute -top-14 left-[110px] w-[110px] -rotate-[12deg] drop-shadow-xl z-10"
          />

          {/* decor sus dreapta */}
          <img
            src="/images/choco.png"
            alt=""
            className="pointer-events-none absolute -top-14 right-[160px] w-[110px] rotate-[10deg] drop-shadow-xl z-30"
          />

          {/* decor jos (mic) */}
          <img
            src="/images/mini.png"
            alt=""
            className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80px] rotate-[10deg] drop-shadow-lg z-10"
          />

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-end">
            {sampleTorturi.map((tort, i) => (
              <div
                key={tort.id}
                className={[
                  "relative",
                  i === 1 ? "lg:-translate-y-8 z-20" : "z-10",
                ].join(" ")}
                style={{ perspective: "1200px" }}
              >
                {/* ground shadow pt efect 3D */}
                <div className="pointer-events-none absolute -bottom-6 left-10 right-10 h-10 rounded-full bg-black/10 blur-2xl" />

                <div
                  className="transform-gpu"
                  style={{ transform: "rotateX(4deg)" }}
                >
                  <ProductCard
                    image={tort.image}
                    title={tort.title}
                    description={tort.description}
                    rating={tort.rating}
                    ctaVariant={tort.ctaVariant}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* săgeata din dreapta */}
          <button
            aria-label="Next"
            className="hidden md:flex items-center justify-center absolute right-[-10px] top-1/2 translate-y-10 w-9 h-9 rounded-full bg-white border border-black/10 shadow-sm hover:shadow-md transition z-40"
          >
            <ChevronRight className="w-5 h-5 text-black/70" />
          </button>
        </div>
      </div>
    </section>
  );
}
