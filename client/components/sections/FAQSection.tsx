// components/sections/FAQSection.tsx
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FAQItem = {
  q: string;
  a: string;
};

type Props = {
  title?: string;
  subtitle?: string;
  items?: FAQItem[];
};

const defaultItems: FAQItem[] = [
  {
    q: "Cu cât timp înainte trebuie să comand un tort?",
    a: "Recomandăm cu 2–3 zile înainte pentru torturi standard. Pentru torturi personalizate (design complex), ideal 4–7 zile, în funcție de disponibilitate.",
  },
  {
    q: "Pot personaliza tortul (gust, greutate, mesaj)?",
    a: "Da. Poți alege blat, cremă, umpluturi, greutatea și un mesaj pe tort. Spune-ne preferințele și îți propunem variante.",
  },
  {
    q: "Aveți opțiuni pentru alergii sau fără lactoză/gluten?",
    a: "Putem adapta anumite rețete în funcție de cerințe. Te rugăm să menționezi alergiile din start ca să confirmăm posibilitățile pentru produsul dorit.",
  },
  {
    q: "Oferiți livrare sau ridicare din locație?",
    a: "Da. Poți ridica din locație sau putem livra (în funcție de zonă). La comandă îți confirmăm costul și intervalul de livrare.",
  },
  {
    q: "Cum se face plata?",
    a: "Plata se poate face la ridicare/livrare, iar pentru comenzi personalizate putem solicita un avans pentru rezervare.",
  },
  {
    q: "Cum păstrez tortul ca să rămână proaspăt?",
    a: "Păstrează-l la frigider și scoate-l cu 20–30 min înainte de servire pentru o textură și aromă mai bune. Evită expunerea directă la căldură.",
  },
];

function FAQRow({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="rounded-[18px] border border-black/10 bg-white/70 backdrop-blur-sm shadow-[0_10px_26px_rgba(0,0,0,0.06)] overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-[13px] sm:text-[14px] font-semibold text-black/80">
          {item.q}
        </span>
        <ChevronDown
          className={[
            "h-5 w-5 text-black/50 transition-transform",
            isOpen ? "rotate-180" : "rotate-0",
          ].join(" ")}
        />
      </button>

      <div
        className={[
          "grid transition-[grid-template-rows] duration-300 ease-out",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        ].join(" ")}
      >
        <div className="overflow-hidden">
          <div className="px-5 sm:px-6 pb-5 text-[12.5px] leading-relaxed text-black/60">
            {item.a}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection({
  title = "Întrebări frecvente",
  subtitle = "Răspunsuri rapide despre comenzi, personalizare și livrare.",
  items = defaultItems,
}: Props) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="relative py-16 px-6">
      {/* background */}
      <div className="absolute inset-0 bg-gradient-to-l from-pink-200/70 via-pink-100/45 to-white" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-pink-300/35 blur-3xl" />
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-pink-200/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        {/* header */}
        <div className="text-center mb-10">
          <h2
            className="text-[28px] sm:text-[34px] text-black leading-tight"
            style={{ fontFamily: "cursive" }}
          >
            {title}
          </h2>
          <p className="mt-3 text-[14px] sm:text-[15px] text-black/65 max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* list */}
        <div className="grid gap-4">
          {items.map((item, idx) => (
            <FAQRow
              key={item.q}
              item={item}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex((v) => (v === idx ? -1 : idx))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
