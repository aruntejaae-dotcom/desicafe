import { BUSINESS, IMG } from "../lib/constants";
import { StarIcon, WhatsAppButton } from "./shared";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-20 lg:pt-24 bg-[#FFF8EC] text-[#171717]">
      {/* Minimal soft glows — no decorative patterns, imagery is the hero */}
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#D5A624]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[520px] h-[520px] rounded-full bg-[#650C16]/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-20 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT: Copy */}
          <div className="animate-[fadeUp_0.9s_ease-out_both]">
            {/* Small label */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#650C16]/15 bg-white/70 backdrop-blur mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#650C16]" />
              <span className="text-[11px] tracking-[0.28em] uppercase font-semibold text-[#650C16]">
                Authentic Indian • Mughlai • Indo-Chinese
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-5xl leading-[1.2] font-normal text-[#171717] mb-6">
              Your Favourite <span className="italic">Desi Food</span>
              <br />
              Made with <span className="italic">Love</span>
            </h1>

            <p className="text-base sm:text-lg text-[#171717]/70 max-w-xl leading-relaxed mb-8">
              From aromatic biryani and smoky kebabs to comforting curries and Indo-Chinese favourites, enjoy food that feels like home.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 mb-10">
              <WhatsAppButton label="Order on WhatsApp" size="lg" />
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-transparent border border-[#171717]/20 text-[#171717] font-semibold hover:bg-[#171717] hover:text-white transition-all duration-300"
              >
                Explore Our Menu
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Trust line */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <div className="flex items-center gap-2">
                <div className="flex text-[#D5A624]">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <StarIcon key={i} className="w-4 h-4" />
                  ))}
                </div>
                <span className="font-semibold text-[#171717]">{BUSINESS.rating}</span>
                <span className="text-[#171717]/70">Google Rating</span>
              </div>
              <div className="w-px h-5 bg-[#171717]/15" />
              <div>
                <span className="font-semibold text-[#171717]">{BUSINESS.reviewCount}</span>{" "}
                <span className="text-[#171717]/70">Customer Reviews</span>
              </div>
              <div className="w-px h-5 bg-[#171717]/15 hidden sm:block" />
              <div className="text-[#171717]/70">Dine-in • Takeaway • Delivery</div>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-[#171717]/75 text-sm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[#650C16]">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Opposite Falcon Towers, Al Rashidiya 1, Ajman
            </div>
          </div>

          {/* RIGHT: Visual — food image is the hero, no overlays */}
          <div className="relative animate-[fadeIn_1.2s_ease-out_0.3s_both]">
            {/* Subtle decorative ring */}
            <div className="absolute -inset-3 rounded-[2.5rem] border border-[#D5A624]/30 pointer-events-none" />

            {/* Main image — full colour, no gradient overlay */}
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_40px_80px_-30px_rgba(101,12,22,0.45)] ring-1 ring-[#171717]/5 img-zoom">
              <img
                src={IMG.hero}
                alt={IMG.heroAlt}
                loading="eager"
                className="w-full h-full object-cover animate-[slowZoom_14s_ease-in-out_infinite_alternate]"
              />
              {/* Price badge */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#650C16] shadow-xl">
                  <span className="w-2 h-2 rounded-full bg-[#D5A624]" />
                  <span className="text-xs font-semibold tracking-wide uppercase">
                    Affordable favourites from AED 15
                  </span>
                </div>
              </div>
            </div>

            {/* Floating spice element 1 */}
            <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 w-20 h-20 rounded-full overflow-hidden shadow-xl ring-4 ring-[#D5A624]/40 animate-[float_6s_ease-in-out_infinite]">
              <img
                src={IMG.spices}
                alt="Assorted Indian spices"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating element 2 — review chip */}
            <div className="absolute -bottom-4 -right-2 sm:-right-6 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 animate-[float_6s_ease-in-out_0.5s_infinite] border border-[#171717]/5">
              <div className="w-10 h-10 rounded-full bg-[#D5A624]/10 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#D5A624]">
                  <path d="m12 17.3-6.18 3.7 1.64-7.03L2 9.24l7.19-.61L12 2l2.81 6.63L22 9.24l-5.46 4.73 1.64 7.03z" />
                </svg>
              </div>
              <div>
                <div className="text-xs text-[#666] leading-none mb-1">Google Reviews</div>
                <div className="font-display text-[#171717] text-lg leading-none">
                  {BUSINESS.rating}/5
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal cuisine strip */}
      <div className="relative bg-white border-t border-[#171717]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 overflow-hidden">
          <div className="flex items-center justify-between gap-6 text-[#171717]/70 text-xs sm:text-sm tracking-[0.25em] uppercase font-medium flex-wrap">
            {["Indian", "Mughlai", "Indo-Chinese", "Kebabs", "Biryani", "Street Food"].map((w, i) => (
              <span key={i} className="flex items-center gap-6">
                <span>{w}</span>
                <span className="text-[#D5A624]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
