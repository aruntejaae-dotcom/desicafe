import { BUSINESS, OFFERS } from "../lib/constants";
import { SectionHeading, SectionLabel, WhatsAppButton, useReveal } from "./shared";

export function SpecialOffers() {
  const { ref } = useReveal<HTMLDivElement>();
  return (
    <section id="offers" className="relative py-20 lg:py-28 bg-[#FFF8EC]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal max-w-2xl mb-14">
          <SectionLabel>Limited-Time Offers</SectionLabel>
          <SectionHeading>
            Big Flavours.{" "}
            <span className="italic text-[#650C16]">Better Value.</span>
          </SectionHeading>
          <p className="mt-5 text-[#444] text-base sm:text-lg leading-relaxed">
            Discover specially selected meals, family combinations and weekday offers prepared for every craving.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-10">
          {OFFERS.map((offer, i) => (
            <OfferCard key={i} offer={offer} index={i} />
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#650C16] text-white font-semibold hover:bg-[#4a0810] transition"
          >
            View Today's Offers
          </a>
          <WhatsAppButton label="Ask on WhatsApp" size="md" />
        </div>

        <p className="text-[#666] text-sm italic">
          Offers and prices are subject to restaurant confirmation.
        </p>
      </div>
    </section>
  );
}

function OfferCard({
  offer,
  index,
}: {
  offer: (typeof OFFERS)[number];
  index: number;
}) {
  const featured = index === 1;
  return (
    <div
      className={`relative rounded-2xl overflow-hidden card-lift p-7 ${
        featured
          ? "bg-[#171717] text-white ring-1 ring-[#171717]"
          : "bg-white text-[#171717] ring-1 ring-[#171717]/5"
      }`}
    >
      <span
        className={`inline-block text-[10px] tracking-[0.25em] uppercase font-semibold px-3 py-1 rounded-full mb-5 ${
          featured ? "bg-[#E8C253] text-[#171717]" : "bg-[#FFF8EC] text-[#650C16]"
        }`}
      >
        {offer.tag}
      </span>
      <h3
        className={`font-display text-2xl mb-3 font-normal ${
          featured ? "text-white" : "text-[#171717]"
        }`}
      >
        {offer.name}
      </h3>
      <p
        className={`text-base mb-5 leading-relaxed ${
          featured ? "text-white" : "text-[#444]"
        }`}
      >
        {offer.desc}
      </p>
      <div className="flex items-end justify-between pt-5 border-t border-current/10">
        <div>
          <div
            className={`text-[10px] uppercase tracking-wider mb-1 ${
              featured ? "text-white/90" : "text-[#171717]/60"
            }`}
          >
            Sample price
          </div>
          <div
            className={`font-display text-3xl ${
              featured ? "text-[#E8C253]" : "text-[#650C16]"
            }`}
          >
            {offer.price}
          </div>
        </div>
        <a
          href={BUSINESS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
            featured ? "text-white" : "text-[#650C16]"
          } hover:underline`}
        >
          Enquire
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </div>
  );
}
