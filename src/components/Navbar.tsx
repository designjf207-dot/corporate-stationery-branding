import { useEffect, useState } from "react";
import Logo from "./Logo";

const links = [
  { label: "الرئيسية", href: "#home" },
  { label: "عن الهوية", href: "#about" },
  { label: "الشعار", href: "#logo" },
  { label: "الألوان", href: "#colors" },
  { label: "الخطوط", href: "#type" },
  { label: "المطبوعات", href: "#stationery" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/85 shadow-[0_1px_0_rgba(51,51,51,0.08)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#home" aria-label="الصليحابي">
          <Logo size={38} />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="رئيسي">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-arabic text-sm font-medium text-brand-charcoal/80 transition hover:text-brand-orange"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#stationery"
            className="rounded-full bg-brand-orange px-5 py-2.5 font-arabic text-sm font-bold text-white shadow-sm shadow-brand-orange/30 transition hover:bg-brand-orange/90"
          >
            دليل الهوية
          </a>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg text-brand-charcoal lg:hidden"
          aria-label="القائمة"
          aria-expanded={open}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-white/95 px-5 pb-5 backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-1 py-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 font-arabic text-sm font-medium text-brand-charcoal hover:bg-orange-50 hover:text-brand-orange"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
