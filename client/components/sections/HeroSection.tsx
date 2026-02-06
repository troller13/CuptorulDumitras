import Header from "@/components/sections/Header";
import FeaturedCakesSection from "@/components/sections/FeaturedCakesSection";

export default function HeroWithFeatured() {
  return (
    <section className="relative overflow-hidden">
      {/* Background: alb -> auriu/cald (accent în dreapta) */}
      <div className="absolute inset-0 bg-gradient-to-l from-amber-200/80 via-orange-100/55 to-white" />

      {/* Header */}
      <Header />

      {/* HERO content */}
      <div className="relative mx-auto max-w-7xl px-6 pt-[110px] pb-[170px]">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* LEFT */}
          <div className="max-w-[540px]">
            <h1 className="leading-[0.9]">
              <div
                className="text-[44px] md:text-[56px] text-black"
                style={{ fontFamily: "cursive" }}
              >
                Cuptorul
              </div>
              <div
                className="-mt-2 text-[54px] md:text-[74px] text-amber-500"
                style={{ fontFamily: "cursive" }}
              >
                Dumitraș
              </div>
            </h1>

            <p className="mt-5 text-[15px] md:text-[16px] leading-relaxed text-black/70 max-w-[520px]">
              Gust de casă, făcut cu grijă. La Cuptorul Dumitraș găsești pâine
              proaspătă, cozonaci, plăcinte și prăjituri artizanale — iar la
              comandă pregătim deserturi personalizate pentru orice eveniment.
            </p>

            <div className="mt-7 flex items-center gap-4">
              <button className="h-10 px-7 rounded-full bg-amber-500 text-white text-[13px] font-medium hover:bg-amber-600 transition">
                Vezi categoriile
              </button>
              <button className="h-10 px-7 rounded-full border border-black/35 text-black text-[13px] font-medium hover:bg-black/5 transition">
                Comandă acum
              </button>
            </div>

            {/* mici detalii “de brutărie” */}
            <div className="mt-7 flex flex-wrap gap-2 text-[12px] text-black/60">
              <span className="rounded-full border border-black/10 bg-white/60 px-3 py-1">
                🍞 Pâine & patiserie
              </span>
              <span className="rounded-full border border-black/10 bg-white/60 px-3 py-1">
                🥧 Plăcinte de casă
              </span>
              <span className="rounded-full border border-black/10 bg-white/60 px-3 py-1">
                🎂 Torturi la comandă
              </span>
            </div>
          </div>

          {/* RIGHT (produs mare + produs mic) */}
          <div className="relative flex justify-center md:justify-end">
            <div className="relative w-[520px] max-w-full">
              <img
                src="/images/hero-cake.png"
                alt="Cuptorul Dumitraș"
                className="relative z-10 w-full drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ===== FEATURED LAYER OVER HERO ===== */}
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="relative -mt-[110px] pb-10">
          {/* 1) produs “în spate” Featured */}
          <img
            src="/images/cake-left.png"
            alt=""
            className="pointer-events-none absolute -top-[48px] left-[90px] w-[110px] rotate-[-12deg] drop-shadow-lg z-0"
          />

          {/* Container Featured */}
          <div className="relative z-10">
            {/* Refolosim componenta ta; doar schimbă datele din FeaturedCakesSection
               ca să fie produse de brutărie/patiserie (ex: pâine, cozonac, plăcintă etc.) */}
            <FeaturedCakesSection variant="overlay" />
          </div>

          {/* 2) produs “deasupra” Featured */}
          <img
            src="/images/cake-right.png"
            alt=""
            className="pointer-events-none absolute -top-[55px] right-[120px] w-[120px] rotate-[10deg] drop-shadow-lg z-20"
          />
        </div>
      </div>
    </section>
  );
}
