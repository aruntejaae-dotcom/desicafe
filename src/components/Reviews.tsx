import { BUSINESS, REVIEWS } from "../lib/constants";
import { StarIcon, SectionHeading, SectionLabel, useReveal } from "./shared";

export function Reviews() {
  const { ref } = useReveal<HTMLDivElement>();
  return (
    <section id="reviews" className="relative py-20 lg:py-28 bg-white">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-14">
          <SectionLabel>Customer Reviews</SectionLabel>
          <SectionHeading>
            What Our <span className="italic text-[#650C16]">Customers Say</span>
          </SectionHeading>

          <div className="inline-flex items-center gap-3 mt-6 px-5 py-2.5 rounded-full bg-[#FFF8EC] ring-1 ring-[#171717]/5">
            <div className="flex text-[#D5A624]">
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon key={i} className="w-4 h-4" />
              ))}
            </div>
            <span className="font-display text-xl text-[#171717]">{BUSINESS.rating}/5</span>
            <span className="text-[#171717]/70 text-sm">• {BUSINESS.reviewCount} reviews on Google</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {REVIEWS.map((r, i) => (
            <ReviewCard key={i} review={r} />
          ))}
        </div>

        <p className="text-center text-[#666] text-xs italic mt-8">
          Sample review layout — replace with approved Google reviews.
        </p>

        <div className="text-center mt-8">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Desi+Cafeteria+Ajman"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#171717] text-white font-semibold hover:bg-[#000] transition"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.24 1.05-3.72 1.05-2.86 0-5.29-1.93-6.15-4.53H2.18v2.85A10.99 10.99 0 0 0 12 23Z" />
            </svg>
            Read Google Reviews
          </a>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: (typeof REVIEWS)[number] }) {
  return (
    <figure className="card-lift bg-[#FFF8EC] rounded-2xl p-7 relative overflow-hidden ring-1 ring-[#171717]/5">
      {/* Subtle decorative quote */}
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="absolute top-4 right-5 w-14 h-14 text-[#650C16]/10"
        aria-hidden
      >
        <path d="M10 11H6.21C6.54 8.33 8 6.42 10 5.5V3C6 4 3 7 3 11v9h7v-9Zm11 0h-3.79c.33-2.67 1.79-4.58 3.79-5.5V3c-4 1-7 4-7 8v9h7v-9Z" />
      </svg>

      <div className="flex text-[#D5A624] mb-4">
        {Array.from({ length: review.rating }).map((_, i) => (
          <StarIcon key={i} className="w-4 h-4" />
        ))}
      </div>

      <blockquote className="text-[#171717] text-base leading-relaxed mb-6 relative">
        "{review.text}"
      </blockquote>

      <figcaption className="flex items-center gap-3 pt-4 border-t border-[#171717]/10">
        <div className="w-10 h-10 rounded-full bg-[#650C16] text-white font-display font-bold flex items-center justify-center">
          {review.author.charAt(0)}
        </div>
        <div>
          <div className="font-semibold text-[#171717] text-sm">{review.author}</div>
          <div className="text-xs text-[#171717]/70">{review.role}</div>
        </div>
      </figcaption>
    </figure>
  );
}
