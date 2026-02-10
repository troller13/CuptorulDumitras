import Header from "@/components/sections/Header";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  return (
    <>
      <Header />

      <main className="relative min-h-screen">
        {/* background */}
        <div className="absolute inset-0 bg-gradient-to-l from-amber-200/55 via-orange-100/35 to-white" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-amber-300/25 blur-3xl" />
          <div className="absolute -bottom-28 -right-28 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-20">
          {/* heading */}
          <div className="max-w-2xl">
            <h1
              className="text-[36px] sm:text-[46px] text-black"
              style={{ fontFamily: "cursive" }}
            >
              Contact & Comandă
            </h1>
            <p className="mt-3 text-[15px] text-black/65">
              Spune-ne ce tort îți dorești. Ne poți contacta pentru comenzi
              personalizate, evenimente sau informații.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* LEFT – info */}
            <div className="space-y-6">
              <div className="rounded-[26px] bg-white/80 border border-black/10 shadow-lg p-6">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-amber-600" />
                  <span className="text-[14px] text-black/70">
                    +373 XX XXX XXX
                  </span>
                </div>
              </div>

              <div className="rounded-[26px] bg-white/80 border border-black/10 shadow-lg p-6">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-amber-600" />
                  <span className="text-[14px] text-black/70">
                    comenzi@cuptoruldumitras.md
                  </span>
                </div>
              </div>

              <div className="rounded-[26px] bg-white/80 border border-black/10 shadow-lg p-6">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-amber-600" />
                  <span className="text-[14px] text-black/70">
                    Chișinău, Republica Moldova
                  </span>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href="https://wa.me/373XXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-7 rounded-full bg-green-500 text-white text-[14px] font-medium hover:bg-green-600 transition"
              >
                Comandă pe WhatsApp
              </a>
            </div>

            {/* RIGHT – form */}
            <form
              className="rounded-[30px] bg-white/85 border border-black/10 shadow-xl p-8 space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label className="block text-[12px] text-black/60 mb-1">
                  Nume
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full h-11 rounded-full border border-black/10 px-4 text-[14px] outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-[12px] text-black/60 mb-1">
                  Telefon
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className="w-full h-11 rounded-full border border-black/10 px-4 text-[14px] outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-[12px] text-black/60 mb-1">
                  Email (opțional)
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full h-11 rounded-full border border-black/10 px-4 text-[14px] outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-[12px] text-black/60 mb-1">
                  Detalii comandă
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tip tort, eveniment, dată, greutate, decor..."
                  className="w-full rounded-[18px] border border-black/10 px-4 py-3 text-[14px] outline-none focus:border-amber-400 resize-none"
                />
              </div>

              <button
                type="submit"
                className="mt-3 inline-flex items-center justify-center gap-2 h-11 px-8 rounded-full bg-amber-500 text-white text-[14px] font-medium hover:bg-amber-600 transition"
              >
                <Send className="h-4 w-4" />
                Trimite cererea
              </button>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
