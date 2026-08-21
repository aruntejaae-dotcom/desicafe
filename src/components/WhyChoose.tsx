import { SectionHeading, SectionLabel, useReveal } from "./shared";

const BENEFITS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7">
        <path d="M12 2s5 5 5 10a5 5 0 0 1-10 0c0-5 5-10 5-10Z" />
        <path d="M12 22v-5" />
      </svg>
    ),
    title: "Authentic Desi Taste",
    text: "Traditional flavours inspired by Indian and Mughlai cooking.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7">
        <circle cx="12" cy="12" r="9" />
        <path d="M15 9.5a3.5 3.5 0 0 0-5 0M10 14.5s.8 1 2 1 2-1 2-1" />
      </svg>
    ),
    title: "Affordable Prices",
    text: "Satisfying meals for individuals, friends and families.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7">
        <path d="M12 3v3M5.6 5.6l2.1 2.1M3 12h3M5.6 18.4l2.1-2.1M12 21v-3M18.4 18.4l-2.1-2.1M21 12h-3M18.4 5.6l-2.1 2.1" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
    title: "Freshly Prepared",
    text: "Food prepared with attention to flavour, freshness and presentation.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7">
        <path d="M3 9l9-6 9 6v11a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2V9Z" />
      </svg>
    ),
    title: "Dine-in & Delivery",
    text: "Enjoy your meal at the restaurant or order it directly.",
  },
];

const CUISINE_TAGS = ["Indian", "Mughlai", "Indo-Chinese", "Kebabs", "Biryani", "Street Food"];

export function WhyChoose() {
  const { ref } = useReveal<HTMLDivElement>();
  return (
    <section className="relative py-20 lg:py-28 bg-[#FFF8EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-14">
          <SectionLabel>Why Choose Us</SectionLabel>
          <SectionHeading>
            Why Ajman Loves <span className="italic text-[#650C16]">Desi Cafeteria</span>
          </SectionHeading>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((b, i) => (
            <div
              key={i}
              className="card-lift bg-white rounded-2xl p-7 ring-1 ring-[#171717]/5 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[#FFF8EC] text-[#650C16] flex items-center justify-center mx-auto mb-5">
                {b.icon}
              </div>
              <h3 className="font-display text-lg text-[#171717] mb-2">{b.title}</h3>
              <p className="text-sm text-[#555] leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>

        {/* Quiet cuisine marquee */}
        <div className="mt-16 relative overflow-hidden py-6 border-y border-[#171717]/8">
          <div className="marquee-track flex gap-12 items-center text-[#171717]/60 font-display text-xl">
            {[...CUISINE_TAGS, ...CUISINE_TAGS, ...CUISINE_TAGS].map((t, i) => (
              <span key={i} className="flex items-center gap-12 whitespace-nowrap">
                {t}
                <span className="text-[#D5A624]/60 not-italic">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
