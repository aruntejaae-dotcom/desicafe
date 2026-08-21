import { BUSINESS, IMG } from "../lib/constants";
import { WhatsAppButton, MapPinIcon } from "./shared";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden">
      {/* Background image — visible, with lighter tint so photography reads */}
      <div className="absolute inset-0">
        <img
          src={IMG.cta}
          alt={IMG.ctaAlt}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#171717]/75 via-[#171717]/60 to-[#171717]/80" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 text-center text-white">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/15 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D5A624] animate-pulse" />
          <span className="text-[11px] tracking-[0.28em] uppercase font-semibold text-white">
            Open Today
          </span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl leading-[1.2] font-normal mb-6">
          Craving Authentic <span className="italic">Desi Food?</span>
        </h2>
        <p className="text-lg sm:text-xl text-white/95 max-w-2xl mx-auto mb-10 leading-relaxed">
          Your next comforting meal is only one WhatsApp message away.
        </p>

        <div className="flex flex-wrap gap-3 justify-center mb-10">
          <WhatsAppButton label="Order on WhatsApp" size="lg" />
          <a
            href={BUSINESS.mapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#171717] font-semibold hover:bg-[#E8C253] transition"
          >
            <MapPinIcon className="w-4 h-4" />
            Get Directions
          </a>
        </div>

        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur border border-white/10 text-sm text-white/85">
          <span>Dine-in</span>
          <span className="w-1 h-1 rounded-full bg-[#D5A624]" />
          <span>Takeaway</span>
          <span className="w-1 h-1 rounded-full bg-[#D5A624]" />
          <span>Delivery in Ajman</span>
        </div>
      </div>
    </section>
  );
}
