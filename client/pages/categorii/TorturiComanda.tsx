import Header from "@/components/sections/Header";

export default function TorturiLaComanda() {
  return (
    <>
      <Header />

      <main className="relative min-h-screen">
        <div className="absolute inset-0 bg-gradient-to-l from-amber-200/55 via-orange-100/35 to-white" />

        <div className="relative mx-auto max-w-5xl px-6 pt-28 pb-20">
          <h1
            className="text-[34px] sm:text-[44px] text-black"
            style={{ fontFamily: "cursive" }}
          >
            Torturi la comandă
          </h1>

          <p className="mt-4 text-[15px] text-black/65 max-w-2xl">
            Creează tortul perfect: alegi gustul, greutatea, decorul și mesajul.
            Ne poți trimite și o poză ca inspirație.
          </p>

          <div className="mt-10 rounded-[28px] bg-white/80 border border-black/10 shadow-lg p-8 space-y-6">
            <div>
              <h3 className="font-semibold text-black">✔ Arome disponibile</h3>
              <p className="text-black/60 text-[14px]">
                Vanilie, ciocolată, fistic, fructe, caramel sărat, combinații
                personalizate.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-black">✔ Greutate & porții</h3>
              <p className="text-black/60 text-[14px]">
                De la 1 kg până la torturi pe etaje pentru evenimente mari.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-black">
                ✔ Design personalizat
              </h3>
              <p className="text-black/60 text-[14px]">
                Culori, flori, figurine, text, tematică specială.
              </p>
            </div>

            <div className="pt-4">
              <button className="h-11 px-8 rounded-full bg-amber-500 text-white text-[14px] font-medium hover:bg-amber-600 transition">
                Trimite cerere
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
