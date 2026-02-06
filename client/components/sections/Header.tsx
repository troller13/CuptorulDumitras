import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

type HeaderProps = {
  transparent?: boolean;
};

export default function Header({ transparent = false }: HeaderProps) {
  const [open, setOpen] = useState(false);

  const baseNav =
    "relative text-[13px] tracking-wide transition after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:scale-x-0 after:bg-amber-500 after:transition";

  const navItem =
    baseNav + " text-black/70 hover:text-black hover:after:scale-x-100";
  const navActive = baseNav + " text-black after:scale-x-100";

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const linkClassMobile =
    "block rounded-2xl px-4 py-3 text-[14px] font-medium text-black/80 hover:bg-black/5 transition";

  return (
    <header
      className={[
        "sticky top-0 z-50",
        transparent
          ? "bg-transparent"
          : "bg-white/85 backdrop-blur-md border-b border-black/10",
      ].join(" ")}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex h-[76px] items-center">
          {/* LOGO */}
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 group"
          >
            <div className="h-11 w-11 rounded-full bg-white border border-black/10 shadow-sm flex items-center justify-center transition group-hover:scale-105">
              <span className="text-[18px] select-none">🍞</span>
            </div>

            <div className="leading-none">
              <div
                className="text-[15px] text-black"
                style={{ fontFamily: "cursive" }}
              >
                Cuptorul
              </div>
              <div
                className="-mt-[2px] text-[20px] text-amber-600"
                style={{ fontFamily: "cursive" }}
              >
                Dumitraș
              </div>
              <div className="mt-[2px] text-[10px] text-black/50 tracking-wide">
                brutărie & cofetărie artizanală
              </div>
            </div>
          </Link>

          {/* NAV (desktop) */}
          <nav className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-10">
            <NavLink
              to="/desprenoi"
              className={({ isActive }) => (isActive ? navActive : navItem)}
            >
              Despre noi
            </NavLink>
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? navActive : navItem)}
            >
              Acasă
            </NavLink>

            <NavLink
              to="/categorii"
              className={({ isActive }) => (isActive ? navActive : navItem)}
            >
              Torturile noastre
            </NavLink>

            <NavLink
              to="/placintaria"
              className={({ isActive }) => (isActive ? navActive : navItem)}
            >
              Plăcintăria
            </NavLink>
            <NavLink
              to="/patiserie"
              className={({ isActive }) => (isActive ? navActive : navItem)}
            >
              Patiseria
            </NavLink>
          </nav>

          {/* ACTIONS */}
          <div className="ml-auto flex items-center gap-2">
            {/* CTA (desktop) */}
            <Link
              to="/comanda"
              className="hidden sm:inline-flex ml-3 h-9 px-6 rounded-full bg-amber-500 text-white text-[12px] font-medium hover:bg-amber-600 transition shadow-sm items-center"
            >
              Contactează-ne acum
            </Link>

            {/* Burger (mobile) */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="md:hidden h-10 w-10 rounded-full bg-white border border-black/10 shadow-sm flex items-center justify-center"
              aria-label="Deschide meniul"
            >
              <Menu className="h-5 w-5 text-black/70" />
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
<div
  className={[
    "md:hidden fixed inset-0 z-[9999]",
    open ? "block" : "hidden",
  ].join(" ")}
>
  {/* TOP BAR ALB (doar sus) */}
  <div className="absolute top-0 left-0 right-0 h-[76px] bg-white border-b border-black/10" />

  {/* RESTUL: overlay/gradient (nu alb) */}
  <div className="absolute inset-0 pt-[76px] bg-gradient-to-b from-black/20 via-black/25 to-black/30" />

  {/* CONTENT */}
  <div className="relative h-full flex flex-col">
    {/* TOP BAR content */}
    <div className="flex items-center justify-between px-6 h-[76px]">
      <div className="text-[14px] font-semibold text-black">Meniu</div>

      <button
        type="button"
        onClick={() => setOpen(false)}
        className="h-10 w-10 rounded-full bg-white border border-black/10 shadow-sm flex items-center justify-center"
        aria-label="Închide meniul"
      >
        <X className="h-5 w-5 text-black/70" />
      </button>
    </div>

    {/* PANEL (card) pentru link-uri ca să fie lizibil */}
    <div className="flex-1 px-6 py-6">
      <div className="h-full rounded-[26px] bg-white/95 backdrop-blur-md border border-black/10 shadow-[0_30px_120px_rgba(0,0,0,0.25)] p-4">
        <nav className="space-y-2">
          <NavLink
            to="/"
            end
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              [
                "block rounded-2xl px-5 py-4 text-[15px] font-medium transition",
                isActive
                  ? "bg-amber-500/10 text-black"
                  : "text-black/80 hover:bg-black/5",
              ].join(" ")
            }
          >
            Acasă
          </NavLink>

          <NavLink
            to="/categorii"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              [
                "block rounded-2xl px-5 py-4 text-[15px] font-medium transition",
                isActive
                  ? "bg-amber-500/10 text-black"
                  : "text-black/80 hover:bg-black/5",
              ].join(" ")
            }
          >
            Torturile noastre
          </NavLink>

          <NavLink
            to="/placintaria"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              [
                "block rounded-2xl px-5 py-4 text-[15px] font-medium transition",
                isActive
                  ? "bg-amber-500/10 text-black"
                  : "text-black/80 hover:bg-black/5",
              ].join(" ")
            }
          >
            Plăcintăria
          </NavLink>

          <NavLink
            to="/patiserie"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              [
                "block rounded-2xl px-5 py-4 text-[15px] font-medium transition",
                isActive
                  ? "bg-amber-500/10 text-black"
                  : "text-black/80 hover:bg-black/5",
              ].join(" ")
            }
          >
            Patiseria
          </NavLink>

          <NavLink
            to="/desprenoi"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              [
                "block rounded-2xl px-5 py-4 text-[15px] font-medium transition",
                isActive
                  ? "bg-amber-500/10 text-black"
                  : "text-black/80 hover:bg-black/5",
              ].join(" ")
            }
          >
            Despre noi
          </NavLink>
        </nav>

        <div className="mt-4 border-t border-black/10 pt-4">
          <Link
            to="/comanda"
            onClick={() => setOpen(false)}
            className="flex h-12 w-full items-center justify-center rounded-2xl bg-amber-500 text-white text-[14px] font-medium hover:bg-amber-600 transition shadow-sm"
          >
            Contactează-ne acum
          </Link>

          <div className="mt-3 text-center text-[11px] text-black/45">
            brutărie & cofetărie artizanală
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

    </header>
  );
}
