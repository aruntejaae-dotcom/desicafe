import { BUSINESS } from "../lib/constants";
import { WhatsAppButton, SectionHeading, SectionLabel, useReveal } from "./shared";

const STEPS = [
  {
    n: "01",
    title: "Explore the menu",
    text: "Browse our signature dishes and favourites on this page.",
  },
  {
    n: "02",
    title: "Send your order on WhatsApp",
    text: "Message us your items, quantity and any special requests.",
  },
  {
    n: "03",
    title: "Confirm pickup or delivery",
    text: "We confirm availability, price and prepare your order.",
  },
];

export function HowToOrder() {
  const { ref } = useReveal<HTMLDivElement>();
  return (
    <section className="relative py-20 lg:py-28 bg-[#FFF8EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-14">
          <SectionLabel>How To Order</SectionLabel>
          <SectionHeading>
            Your Favourite Food in <span className="italic text-[#650C16]">Three Easy Steps</span>
          </SectionHeading>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {STEPS.map((s, i) => (
            <div
              key={i}
              className="relative card-lift bg-white rounded-2xl p-8 border border-black/5 shadow-sm"
            >
              <div className="font-display text-6xl text-[#D5A624]/50 leading-none mb-4">
                {s.n}
              </div>
              <h3 className="font-display text-xl text-[#171717] mb-2">{s.title}</h3>
              <p className="text-sm text-[#555] leading-relaxed">{s.text}</p>
              {i < 2 && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="hidden md:block absolute -right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-[#D5A624]/60"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              )}
            </div>
          ))}
        </div>

        {/* Clean CTA card */}
        <div className="relative rounded-3xl overflow-hidden bg-[#171717] text-white p-8 sm:p-12 lg:p-16 text-center">
          <div className="relative">
            <div className="text-[11px] tracking-[0.3em] uppercase text-[#D5A624] font-semibold mb-4">
              Hungry Now?
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-normal mb-4 leading-[1.2]">
              Let's Prepare <span className="italic">Your Order.</span>
            </h3>
            <p className="text-white/90 max-w-xl mx-auto mb-8">
              Message us on {BUSINESS.phone} for menu enquiries, current prices and availability.
            </p>
            <WhatsAppButton label="Order on WhatsApp" size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
