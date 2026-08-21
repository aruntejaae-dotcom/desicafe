import { IMG } from "../lib/constants";
import { SectionHeading, SectionLabel, useReveal } from "./shared";

export function Gallery() {
  const { ref } = useReveal<HTMLDivElement>();
  return (
    <section className="relative py-20 lg:py-28 bg-[#FFF8EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-14">
          <SectionLabel>Gallery</SectionLabel>
          <SectionHeading>
            A Feast for <span className="italic text-[#650C16]">Your Eyes</span>
          </SectionHeading>
        </div>

        {/* Desktop: masonry */}
        <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-4 auto-rows-[220px]">
          {IMG.gallery.map((g, i) => {
            // Make first and fifth span 2 rows, third span 2 cols
            let className = "rounded-2xl overflow-hidden img-zoom relative group";
            if (i === 0) className += " row-span-2";
            if (i === 2) className += " col-span-2";
            if (i === 5) className += " row-span-2";
            return (
              <div key={i} className={className}>
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/95 via-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-5">
                  <div className="text-[#650C16] text-[10px] tracking-[0.25em] uppercase font-semibold mb-1">
                    Desi Cafeteria
                  </div>
                  <div className="font-display text-[#171717] text-xl">{g.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile: horizontal swipeable gallery */}
        <div className="md:hidden -mx-4 px-4">
          <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4">
            {IMG.gallery.map((g, i) => (
              <div
                key={i}
                className="flex-none w-[75%] snap-center aspect-[4/5] rounded-2xl overflow-hidden img-zoom relative"
              >
                <img src={g.src} alt={g.alt} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white/95 via-white/40 to-transparent p-5">
                  <div className="text-[#650C16] text-[10px] tracking-[0.25em] uppercase font-semibold mb-1">
                    Desi Cafeteria
                  </div>
                  <div className="font-display text-[#171717] text-lg">{g.label}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#555] text-center mt-2">Swipe to explore →</p>
        </div>
      </div>
    </section>
  );
}
