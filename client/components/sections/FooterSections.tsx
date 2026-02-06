// src/components/sections/FooterSection.tsx
import {
  Instagram,
  Phone,
  MapPin,
  Clock,
  Navigation,
  Mail,
} from "lucide-react";

function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.7 7.2c-1-.8-1.6-2-1.6-3.3h-2.7v12.2c0 1.4-1.1 2.6-2.6 2.6-1.4 0-2.6-1.1-2.6-2.6S8.4 13.5 9.8 13.5c.3 0 .6.1.9.2V11c-.3-.1-.6-.1-.9-.1-3 0-5.4 2.4-5.4 5.4 0 3 2.4 5.4 5.4 5.4s5.4-2.4 5.4-5.4V9.5c1.3 1 2.9 1.5 4.5 1.5V8.4c-1.1 0-2.2-.4-3-1.2z" />
    </svg>
  );
}

function SocialIcon({
  children,
  label,
  sublabel,
  href,
}: {
  children: React.ReactNode;
  label: string;
  sublabel: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col items-center gap-3"
    >
      <div className="h-14 w-14 rounded-full bg-white/70 border border-black/10 shadow-[0_14px_30px_rgba(0,0,0,0.10)] grid place-items-center transition group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_40px_rgba(0,0,0,0.14)]">
        {children}
      </div>
      <div className="text-center">
        <div className="text-[12px] font-semibold text-black/70">{label}</div>
        <div className="text-[11px] text-black/45">{sublabel}</div>
      </div>
    </a>
  );
}

export default function FooterSection() {
  return (
    <footer className="relative overflow-hidden border-t border-black/10">
      {/* background – se potrivește cu tema patiseriei */}
      <div className="absolute inset-0 bg-gradient-to-l from-pink-200/50 via-pink-100/35 to-[#fffaf7]" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-pink-300/25 blur-3xl" />
        <div className="absolute -bottom-28 -right-28 h-96 w-96 rounded-full bg-pink-200/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-14">
        {/* OUR LOCATION */}
        <div className="text-center">
          <p className="tracking-[0.22em] text-[12px] font-semibold text-black/55">
            OUR LOCATION
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* left: info */}
          <div className="rounded-[22px] bg-white/60 border border-black/10 shadow-[0_18px_40px_rgba(0,0,0,0.10)] p-6 md:p-7">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 h-9 w-9 rounded-full bg-white/80 border border-black/10 grid place-items-center">
                  <Navigation className="h-4 w-4 text-black/60" />
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-black/75">
                    Cuptorul Dumitraș
                  </div>
                  <div className="text-[12px] text-black/50 leading-relaxed">
                    Satul, MD-3034, Rublenița, Republica Moldova
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 h-9 w-9 rounded-full bg-white/80 border border-black/10 grid place-items-center">
                  <MapPin className="h-4 w-4 text-black/60" />
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-black/75">
                    Repere
                  </div>
                  <div className="text-[12px] text-black/50 leading-relaxed">
                    Aproape de centru • Școală peste drum
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-0.5 h-9 w-9 rounded-full bg-white/80 border border-black/10 grid place-items-center">
                  <Clock className="h-4 w-4 text-black/60" />
                </div>
                <div className="w-full">
                  <div className="text-[13px] font-semibold text-black/75">
                    Zile lucrătoare
                  </div>

                  <div className="mt-2 grid grid-cols-2 gap-y-2 text-[12px] text-black/55">
                    <div>Luni</div>
                    <div className="text-right">09:00 – 20:00</div>
                    <div>Marți</div>
                    <div className="text-right">09:00 – 20:00</div>
                    <div>Miercuri</div>
                    <div className="text-right">09:00 – 20:00</div>
                    <div>Joi</div>
                    <div className="text-right">09:00 – 20:00</div>
                    <div>Vineri</div>
                    <div className="text-right">09:00 – 21:00</div>
                    <div>Sâbătă</div>
                    <div className="text-right">10:00 – 21:00</div>
                    <div>Duminică</div>
                    <div className="text-right">10:00 – 19:00</div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href="tel:+37369037485"
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-white/80 border border-black/10 text-[12px] font-medium text-black/70 shadow-sm hover:bg-white transition"
                >
                  <Phone className="h-4 w-4" />
                  +373 69 037 485
                </a>
              </div>
            </div>
          </div>

          {/* right: map */}
          <div className="rounded-[22px] bg-white/60 border border-black/10 shadow-[0_18px_40px_rgba(0,0,0,0.10)] overflow-hidden">
            <div className="h-[320px] w-full">
              {/* Înlocuiește src cu linkul tău Google Maps embed */}
              <iframe
                title="Location map"
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2661.066167132424!2d28.2075046!3d48.166806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40ccc10d55a3ef99%3A0xcc54e80b7d8bc2dd!2sCuptorul%20Dumitra%C8%99!5e0!3m2!1sro!2s!4v1770232170291!5m2!1sro!2s"
              />
            </div>
          </div>
        </div>

        {/* Let's Connect */}
        <div className="mt-14 text-center">
          <h3 className="text-[26px] sm:text-[28px] font-semibold text-black/75">
            Suntem și pe
          </h3>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-8 items-center justify-items-center">
          <SocialIcon
            href="https://www.tiktok.com"
            label="TikTok"
            sublabel="@cuptoruldumitras"
          >
            <TikTokIcon className="h-6 w-6 text-black/70" />
          </SocialIcon>

          <SocialIcon
            href="https://www.instagram.com"
            label="Instagram"
            sublabel="@cuptoruldumitras"
          >
            <Instagram className="h-6 w-6 text-black/70" />
          </SocialIcon>

          <SocialIcon
            href="https://wa.me/37369037485"
            label="WhatsApp"
            sublabel="+373 69 037 485"
          >
            <Phone className="h-6 w-6 text-black/70" />
          </SocialIcon>
        </div>

        <div className="mt-12 text-center text-[12px] text-black/45">
          © {new Date().getFullYear()} Cuptorul Dumitraș. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
