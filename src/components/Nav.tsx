import { useEffect, useState } from "react";
import { BUSINESS } from "../lib/constants";
import { PhoneIcon, WhatsAppButton, WhatsAppIcon, MapPinIcon } from "./shared";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#menu", label: "Our Menu" },
  { href: "#offers", label: "Special Offers" },
  { href: "#about", label: "About Us" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-[#171717]/5"
          : "bg-white/30 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group" aria-label="Desi Cafeteria — home">
            <div className="relative w-11 h-11 rounded-full bg-[#650C16] flex items-center justify-center transition">
              <span className="font-display text-xl font-bold text-[#D5A624]">D</span>
            </div>
            <div className="leading-tight">
              <div className="font-display text-[#171717] text-lg sm:text-xl tracking-wide">Desi Cafeteria</div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-[#650C16]">Ajman • Est.</div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-[#171717]/80 hover:text-[#650C16] transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#650C16] hover:after:w-full after:transition-all"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <WhatsAppButton label="Order on WhatsApp" />
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="lg:hidden w-10 h-10 rounded-md text-[#171717] flex items-center justify-center"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu panel */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            open ? "max-h-[420px] pb-6" : "max-h-0"
          }`}
        >
          <nav className="flex flex-col gap-1 pt-2" aria-label="Mobile">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-[#171717]/80 hover:bg-[#FFF8EC] hover:text-[#650C16] rounded-md text-base"
              >
                {l.label}
              </a>
            ))}
            <div className="px-4 pt-3">
              <WhatsAppButton label="Order on WhatsApp" className="w-full justify-center" />
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

// Sticky bottom bar (mobile only) — always visible for quick contact
export function MobileBottomBar() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#650C16] border-t border-[#D5A624]/30 shadow-[0_-8px_24px_rgba(0,0,0,0.2)]">
      <div className="grid grid-cols-3">
        <a
          href={`tel:${BUSINESS.phoneTel}`}
          className="flex flex-col items-center justify-center py-2.5 text-white hover:bg-white/5 transition"
        >
          <PhoneIcon className="w-5 h-5 mb-0.5 text-[#E8C253]" />
          <span className="text-[10px] tracking-wider uppercase">Call</span>
        </a>
        <a
          href="#menu"
          className="flex flex-col items-center justify-center py-2.5 text-white border-x border-[#D5A624]/20 hover:bg-white/5 transition"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 mb-0.5 text-[#E8C253]">
            <path d="M4 4h11a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4V4Z" />
            <path d="M8 8h7M8 12h7M8 16h4" />
          </svg>
          <span className="text-[10px] tracking-wider uppercase">Menu</span>
        </a>
        <a
          href={BUSINESS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 text-white bg-[#2F7A4A] hover:bg-[#225E38] transition"
        >
          <WhatsAppIcon className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-wider uppercase">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

// Floating WhatsApp FAB (desktop/tablet)
export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <a
      href={BUSINESS.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="hidden lg:flex fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full bg-[#2F7A4A] text-white items-center justify-center shadow-xl shadow-[#2F7A4A]/40 hover:bg-[#225E38] hover:scale-110 transition-all"
    >
      <span className="absolute inset-0 rounded-full bg-[#2F7A4A]/40 animate-ping"></span>
      <WhatsAppIcon className="w-7 h-7 relative" />
    </a>
  );
}

// Small location strip (used under hero)
export function LocationPill() {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-[#D5A624]/30 shadow-sm">
      <MapPinIcon className="w-4 h-4 text-[#650C16]" />
      <span className="text-xs font-medium text-[#171717]">{BUSINESS.addressShort}</span>
    </div>
  );
}
