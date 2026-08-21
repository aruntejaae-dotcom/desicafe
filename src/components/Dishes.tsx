import { BUSINESS, SIGNATURE_DISHES } from "../lib/constants";
import { SectionHeading, SectionLabel, WhatsAppIcon, useReveal } from "./shared";

export function SignatureDishes() {
  const { ref } = useReveal<HTMLDivElement>();
  return (
    <section id="menu" className="relative py-20 lg:py-28 bg-white">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-14">
          <SectionLabel>Signature Dishes</SectionLabel>
          <SectionHeading>Ajman's Favourite <span className="italic text-[#650C16]">Desi Dishes</span></SectionHeading>
          <p className="mt-5 text-[#444] text-base sm:text-lg leading-relaxed">
            Freshly prepared favourites packed with authentic flavour.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SIGNATURE_DISHES.map((dish, i) => (
            <DishCard key={i} dish={dish} />
          ))}
        </div>

        <p className="text-center mt-10 text-sm text-[#666] italic">
          Menu items and prices shown are placeholders and can be updated with the restaurant's approved menu.
        </p>
      </div>
    </section>
  );
}

function DishCard({ dish }: { dish: (typeof SIGNATURE_DISHES)[number] }) {
  return (
    <article className="card-lift group bg-[#FFF8EC] rounded-2xl overflow-hidden ring-1 ring-[#171717]/5">
      {/* Image-forward — taller aspect, no overlay */}
      <div className="img-zoom aspect-[5/4] relative bg-white">
        <img
          src={dish.img.src}
          alt={dish.img.alt}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white text-xs font-semibold text-[#650C16] shadow-sm">
          {dish.price}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-normal text-[#171717] mb-2 group-hover:text-[#650C16] transition-colors">
          {dish.name}
        </h3>
        <p className="text-base text-[#444] leading-relaxed mb-5">{dish.desc}</p>
        <a
          href={BUSINESS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F7A4A] hover:text-[#225E38] group/btn"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>Order Now</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 transition-transform group-hover/btn:translate-x-1">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </a>
      </div>
    </article>
  );
}
