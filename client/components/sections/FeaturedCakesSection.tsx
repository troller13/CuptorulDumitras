import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "@/components/sections/ProductCard";
import { useEffect, useMemo, useState } from "react";

type Tort = {
  id: number;
  image: string;
  title: string;
  description: string;
 
  ctaVariant?: "dark" | "light";
};

const sampleTorturi: Tort[] = [
  {
    id: 1,
    image: "/images/cake1.png",
    title: "Tort „Berry Bliss”",
    description:
      "Blat pufos de vanilie, cremă fină și căpșuni proaspete. Ideal pentru aniversări.",
  
    ctaVariant: "dark",
  },
  {
    id: 2,
    image: "/images/cake2.png",
    title: "Tort „Choco Velvet”",
    description:
      "Ciocolată intensă, cremă catifelată și glazură lucioasă. Elegant și intens.",

    ctaVariant: "light",
  },
  {
    id: 3,
    image: "/images/cake3.png",
    title: "Tort „Vanilla Cloud”",
    description:
      "Blat aerat, cremă de vanilie și note fine de caramel. Clasic și delicat.",
   
    ctaVariant: "light",
  },
  {
    id: 4,
    image: "/images/cake4.png",
    title: "Tort „Pistachio Dream”",
    description:
      "Cremă de fistic, blat fin și textură catifelată. Pentru iubitorii de fistic.",
    
    ctaVariant: "dark",
  },
  {
    id: 5,
    image: "/images/cake5.png",
    title: "Tort „Salted Caramel”",
    description:
      "Caramel sărat, cremă fină și blat pufos. Echilibru perfect dulce-sărat.",

    ctaVariant: "light",
  },
  {
    id: 6,
    image: "/images/cake6.png",
    title: "Tort „Red Velvet”",
    description:
      "Red velvet umed, cream cheese și inserție de fructe. Super popular.",

    ctaVariant: "dark",
  },
  {
    id: 7,
    image: "/images/cake7.png",
    title: "Tort „Oreo Cheesecake”",
    description:
      "Biscuiți Oreo, cream cheese aerat și blat de cacao. Intens și cremos.",

    ctaVariant: "light",
  },
  {
    id: 8,
    image: "/images/cake8.png",
    title: "Tort „Raffaello”",
    description: "Cocos, ciocolată albă și note de zmeură. Fin și rafinat.",

    ctaVariant: "dark",
  },
];

type Props = { variant?: "normal" | "overlay" };

function usePerView() {
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const sm = window.matchMedia("(min-width: 640px)");

    const update = () => {
      if (lg.matches) setPerView(3);
      else if (sm.matches) setPerView(2);
      else setPerView(1);
    };

    update();
    lg.addEventListener("change", update);
    sm.addEventListener("change", update);

    return () => {
      lg.removeEventListener("change", update);
      sm.removeEventListener("change", update);
    };
  }, []);

  return perView;
}

export default function FeaturedCakesSection({ variant = "normal" }: Props) {
  const isOverlay = variant === "overlay";
  const perView = usePerView();

  // folosim index “curent” în range [0..n-1]
  const [index, setIndex] = useState(0);

  // clonăm capete ca să putem face loop smooth
  const slides = useMemo(() => {
    const n = sampleTorturi.length;
    const head = sampleTorturi.slice(0, perView);
    const tail = sampleTorturi.slice(Math.max(0, n - perView), n);
    return [...tail, ...sampleTorturi, ...head];
  }, [perView]);

  // pornește “în mijloc” (după tail clones)
  const baseOffset = perView;
  const total = sampleTorturi.length;

  // poziția track-ului în “slides”
  const [pos, setPos] = useState(baseOffset);
  const [animate, setAnimate] = useState(true);

  // sincronizăm când se schimbă perView (resize)
  useEffect(() => {
    setAnimate(false);
    setIndex(0);
    setPos(baseOffset);
    const t = window.setTimeout(() => setAnimate(true), 20);
    return () => window.clearTimeout(t);
  }, [perView]);

  const canLoop = total > perView;

  const next = () => {
    if (!canLoop) return;
    setAnimate(true);
    setPos((p) => p + 1);
    setIndex((i) => (i + 1) % total);
  };

  const prev = () => {
    if (!canLoop) return;
    setAnimate(true);
    setPos((p) => p - 1);
    setIndex((i) => (i - 1 + total) % total);
  };

  // după ce se termină tranziția, dacă suntem în clone, sărim instant la poziția reală
  const onTransitionEnd = () => {
    if (!canLoop) return;

    // dacă am trecut în “head clones” (după sample)
    if (pos >= baseOffset + total) {
      setAnimate(false);
      setPos(baseOffset);
      requestAnimationFrame(() => setAnimate(true));
    }

    // dacă am trecut în “tail clones” (înainte de sample)
    if (pos < baseOffset) {
      setAnimate(false);
      setPos(baseOffset + total - 1);
      requestAnimationFrame(() => setAnimate(true));
    }
  };

  // width per slide (în procente) depinde de perView
  const slideW = 100 / perView;
  const translateX = -(pos * slideW);

  return (
    <section className={`relative ${isOverlay ? "" : "pt-10 pb-6"}`}>
      <div className={isOverlay ? "px-8" : "max-w-7xl mx-auto px-8"}>
        <div className="relative">
          {/* decor */}
          <img
            src="/images/slice.png"
            alt=""
            className="pointer-events-none absolute -top-14 left-[110px] w-[110px] -rotate-[12deg] drop-shadow-xl z-10 hidden md:block"
          />
          <img
            src="/images/choco.png"
            alt=""
            className="pointer-events-none absolute -top-14 right-[160px] w-[110px] rotate-[10deg] drop-shadow-xl z-30 hidden md:block"
          />
          <img
            src="/images/mini.png"
            alt=""
            className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80px] rotate-[10deg] drop-shadow-lg z-10 hidden md:block"
          />

          {/* viewport */}
          <div className="relative overflow-hidden">
            {/* track */}
            <div
              onTransitionEnd={onTransitionEnd}
              className={[
                "flex",
                animate
                  ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : "transition-none",
              ].join(" ")}
              style={{ transform: `translateX(${translateX}%)` }}
            >
              {slides.map((tort, i) => (
                <div
                  key={`${tort.id}-${i}`}
                  className="shrink-0 px-4"
                  style={{ width: `${slideW}%` }}
                >
                  <div className="relative" style={{ perspective: "1200px" }}>
                    <div className="pointer-events-none absolute -bottom-6 left-10 right-10 h-10 rounded-full bg-black/10 blur-2xl" />
                    <div
                      className="transform-gpu"
                      style={{ transform: "rotateX(4deg)" }}
                    >
                      <ProductCard
                        image={tort.image}
                        title={tort.title}
                        description={tort.description}
                        ctaVariant={tort.ctaVariant}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* controls */}
          <button
            aria-label="Previous"
            onClick={prev}
            disabled={!canLoop}
            className={[
              "hidden md:flex items-center justify-center absolute left-[-10px] top-1/2 translate-y-10 w-9 h-9 rounded-full bg-white border border-black/10 shadow-sm transition z-40",
              canLoop ? "hover:shadow-md" : "opacity-40 cursor-not-allowed",
            ].join(" ")}
          >
            <ChevronLeft className="w-5 h-5 text-black/70" />
          </button>

          <button
            aria-label="Next"
            onClick={next}
            disabled={!canLoop}
            className={[
              "hidden md:flex items-center justify-center absolute right-[-10px] top-1/2 translate-y-10 w-9 h-9 rounded-full bg-white border border-black/10 shadow-sm transition z-40",
              canLoop ? "hover:shadow-md" : "opacity-40 cursor-not-allowed",
            ].join(" ")}
          >
            <ChevronRight className="w-5 h-5 text-black/70" />
          </button>

          {/* dots (optional, arată “smooth”) */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {Array.from({ length: total }).map((_, i) => (
              <div
                key={i}
                className={[
                  "h-2 rounded-full transition-all",
                  i === index ? "w-6 bg-black/60" : "w-2 bg-black/20",
                ].join(" ")}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
