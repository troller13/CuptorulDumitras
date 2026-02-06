// src/pages/DespreNoi.tsx
import Header from "@/components/sections/Header";
import FooterSection from "@/components/sections/FooterSections";
import {
  Sparkles,
  Leaf,
  HeartHandshake,
  BadgeCheck,
  Clock,
  MapPin,
} from "lucide-react";

export default function DespreNoi() {
  return (
    <>
      <Header />

      <main className="relative min-h-screen">
        {/* bg (same theme) */}
        <div className="absolute inset-0 bg-gradient-to-l from-pink-200/55 via-pink-100/35 to-white" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-pink-300/25 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-pink-200/35 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-16">
          {/* hero */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-[12px] tracking-[0.22em] font-semibold text-black/55">
                DESPRE NOI
              </p>
              <h1
                className="mt-3 text-[38px] sm:text-[48px] leading-tight text-black"
                style={{ fontFamily: "cursive" }}
              >
                Cuptorul Dumitraș
              </h1>
              <p className="mt-5 text-[14px] sm:text-[15px] text-black/65 leading-relaxed max-w-xl">
                Suntem o patiserie artizanală care pune accent pe gust curat,
                texturi fine și ingrediente premium. Pregătim zilnic torturi la
                kg, deserturi la pahar, mini deserturi și eclere — cu aceeași
                grijă ca pentru familie.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="/patiserie"
                  className="h-11 px-6 rounded-full bg-black text-white text-[12px] font-medium shadow-sm hover:bg-black/90 transition inline-flex items-center justify-center"
                >
                  Vezi meniul →
                </a>
                <a
                  href="/contact"
                  className="h-11 px-6 rounded-full bg-white/80 border border-black/10 text-black/70 text-[12px] font-medium shadow-sm hover:bg-white transition inline-flex items-center justify-center"
                >
                  Contact →
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[26px] bg-white/60 border border-black/10 shadow-[0_18px_40px_rgba(0,0,0,0.10)] overflow-hidden">
                <div className="p-6 md:p-7">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-[20px] bg-white/80 border border-black/10 p-5">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-white border border-black/10 grid place-items-center">
                          <Sparkles className="h-5 w-5 text-black/65" />
                        </div>
                        <div>
                          <div className="text-[12px] font-semibold text-black/70">
                            Artizanal
                          </div>
                          <div className="text-[11px] text-black/45">
                            făcut pe loc
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-[20px] bg-white/80 border border-black/10 p-5">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-white border border-black/10 grid place-items-center">
                          <Leaf className="h-5 w-5 text-black/65" />
                        </div>
                        <div>
                          <div className="text-[12px] font-semibold text-black/70">
                            Ingrediente
                          </div>
                          <div className="text-[11px] text-black/45">
                            premium & fresh
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-[20px] bg-white/80 border border-black/10 p-5">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-white border border-black/10 grid place-items-center">
                          <BadgeCheck className="h-5 w-5 text-black/65" />
                        </div>
                        <div>
                          <div className="text-[12px] font-semibold text-black/70">
                            Calitate
                          </div>
                          <div className="text-[11px] text-black/45">
                            rețete testate
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-[20px] bg-white/80 border border-black/10 p-5">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-white border border-black/10 grid place-items-center">
                          <HeartHandshake className="h-5 w-5 text-black/65" />
                        </div>
                        <div>
                          <div className="text-[12px] font-semibold text-black/70">
                            Comenzi
                          </div>
                          <div className="text-[11px] text-black/45">
                            evenimente & cadouri
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 rounded-[20px] bg-white/80 border border-black/10 p-5">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 h-10 w-10 rounded-full bg-white border border-black/10 grid place-items-center">
                        <Clock className="h-5 w-5 text-black/65" />
                      </div>
                      <div>
                        <div className="text-[12px] font-semibold text-black/70">
                          Proaspăt zilnic
                        </div>
                        <p className="mt-1 text-[12px] text-black/55 leading-relaxed">
                          Pregătim loturi mici ca să păstrăm gustul și textura
                          la nivelul pe care îl aștepți — fără compromisuri.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* subtle accent */}
              <div className="pointer-events-none absolute -z-10 -top-10 -right-10 h-40 w-40 rounded-full bg-pink-300/25 blur-3xl" />
            </div>
          </div>

          {/* values / story */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-[22px] bg-white/60 border border-black/10 shadow-[0_18px_40px_rgba(0,0,0,0.10)] p-7">
              <h3 className="text-[16px] font-semibold text-black/75">
                Povestea
              </h3>
              <p className="mt-3 text-[13px] text-black/60 leading-relaxed">
                Am început cu rețete de casă și dorința de a aduce deserturi
                elegante, dar autentice. Azi, Cuptorul Dumitraș înseamnă
                artizanat modern: gust intens, porții echilibrate și finisaje
                curate.
              </p>
            </div>

            <div className="rounded-[22px] bg-white/60 border border-black/10 shadow-[0_18px_40px_rgba(0,0,0,0.10)] p-7">
              <h3 className="text-[16px] font-semibold text-black/75">
                Ce ne diferențiază
              </h3>
              <ul className="mt-4 space-y-2 text-[13px] text-black/60">
                <li>• creme fine (mascarpone, ganache, cremeux)</li>
                <li>
                  • combinații moderne (fructul pasiunii, fistic, caramel sărat)
                </li>
                <li>• texturi: crocant + mousse + blat umed</li>
                <li>• aspect premium, fără a pierde “gustul de acasă”</li>
              </ul>
            </div>

            <div className="rounded-[22px] bg-white/60 border border-black/10 shadow-[0_18px_40px_rgba(0,0,0,0.10)] p-7">
              <h3 className="text-[16px] font-semibold text-black/75">
                Pentru tine
              </h3>
              <p className="mt-3 text-[13px] text-black/60 leading-relaxed">
                Indiferent dacă vrei un tort pentru aniversare sau un desert
                rapid pentru cafea, îți oferim opțiuni care arată bine și au
                gust memorabil.
              </p>

              <div className="mt-5 flex items-center gap-3 text-[12px] text-black/55">
                <MapPin className="h-4 w-4" />
                <span>Rublenița, Moldova</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-14 rounded-[26px] bg-white/60 border border-black/10 shadow-[0_18px_40px_rgba(0,0,0,0.10)] p-7 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h3 className="text-[20px] md:text-[22px] font-semibold text-black/75">
                  Ai un eveniment?
                </h3>
                <p className="mt-2 text-[13px] text-black/60">
                  Spune-ne data, numărul de porții și preferințele — îți
                  recomandăm combinația perfectă.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="/contact"
                  className="h-11 px-6 rounded-full bg-black text-white text-[12px] font-medium shadow-sm hover:bg-black/90 transition inline-flex items-center justify-center"
                >
                  Trimite o cerere →
                </a>
                <a
                  href="/patiserie"
                  className="h-11 px-6 rounded-full bg-white/80 border border-black/10 text-black/70 text-[12px] font-medium shadow-sm hover:bg-white transition inline-flex items-center justify-center"
                >
                  Vezi produsele →
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <FooterSection />
    </>
  );
}
