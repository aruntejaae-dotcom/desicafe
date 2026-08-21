import { BUSINESS, IMG } from "../lib/constants";
import { PhoneIcon, MapPinIcon, SectionHeading, SectionLabel, useReveal } from "./shared";

const STATS = [
  { value: "4.6/5", label: "Google Rating" },
  { value: "58", label: "Customer Reviews" },
  { value: "AED 1–50", label: "Price Range" },
];

export function About() {
  const { ref } = useReveal<HTMLDivElement>();
  return (
    <section id="about" className="relative py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT: Image — no decoration, full focus on photography */}
          <div className="relative">
            <div className="relative aspect-[5/6] rounded-3xl overflow-hidden shadow-[0_30px_60px_-30px_rgba(23,23,23,0.35)] img-zoom">
              <img
                src={IMG.about}
                alt={IMG.aboutAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Clean rating card */}
            <div className="absolute -bottom-8 -right-4 sm:-right-8 bg-white rounded-2xl shadow-xl ring-1 ring-[#171717]/5 p-6 w-56">
              <div className="flex items-center gap-2 text-[#D5A624] mb-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="m12 17.3-6.18 3.7 1.64-7.03L2 9.24l7.19-.61L12 2l2.81 6.63L22 9.24l-5.46 4.73 1.64 7.03z" />
                  </svg>
                ))}
              </div>
              <div className="font-display text-3xl text-[#171717] mb-1">{BUSINESS.rating}/5</div>
              <div className="text-xs text-[#555] uppercase tracking-widest">Google Rating</div>
            </div>
          </div>

          {/* RIGHT: Copy */}
          <div>
            <SectionLabel>Our Story</SectionLabel>
            <SectionHeading>
              A Neighbourhood Restaurant Serving Food That Feels Like{" "}
              <span className="italic text-[#650C16]">Home</span>
            </SectionHeading>
            <p className="mt-6 text-[#444] leading-relaxed text-base sm:text-lg">
              Desi Cafeteria brings together the flavours people love — from fragrant rice dishes and rich curries to grilled kebabs, parathas and Indo-Chinese favourites. Located in Al Rashidiya 1, Ajman, we welcome families, professionals and food lovers looking for comforting meals at approachable prices.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-[#171717]/10">
              {STATS.map((s, i) => (
                <div key={i}>
                  <div className="font-display text-2xl sm:text-3xl text-[#650C16] leading-none mb-1">
                    {s.value}
                  </div>
                  <div className="text-xs sm:text-sm text-[#555] uppercase tracking-wider">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mt-10">
              <a
                href={BUSINESS.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#650C16] text-white font-semibold hover:bg-[#4a0810] transition"
              >
                <MapPinIcon className="w-4 h-4" />
                Get Directions
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border-2 border-[#650C16] text-[#650C16] font-semibold hover:bg-[#650C16] hover:text-white transition"
              >
                <PhoneIcon className="w-4 h-4" />
                Call {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
