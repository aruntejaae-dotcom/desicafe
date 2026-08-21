import { BUSINESS } from "../lib/constants";
import { MapPinIcon, PhoneIcon, WhatsAppButton, SectionHeading, SectionLabel, useReveal } from "./shared";

export function Contact() {
  const { ref } = useReveal<HTMLDivElement>();
  return (
    <section id="contact" className="relative py-20 lg:py-28 bg-[#FFF8EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-14">
          <SectionLabel>Find Us</SectionLabel>
          <SectionHeading>Location & Contact</SectionHeading>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          {/* LEFT: info */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-black/5 shadow-md">
            <h3 className="font-display text-3xl text-[#171717] mb-6">Visit Desi Cafeteria</h3>

            <dl className="space-y-5">
              <InfoRow
                icon={<MapPinIcon className="w-5 h-5" />}
                label="Address"
                value={BUSINESS.address}
              />
              <InfoRow
                icon={<PhoneIcon className="w-5 h-5" />}
                label="Phone"
                value={
                  <a href={`tel:${BUSINESS.phoneTel}`} className="hover:text-[#650C16]">
                    {BUSINESS.phone}
                  </a>
                }
              />
              <InfoRow
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                }
                label="Opening Hours"
                value={BUSINESS.hours}
              />
              <InfoRow
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                    <path d="M20 7H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2Z" />
                    <path d="M2 11h20" />
                  </svg>
                }
                label="Price Range"
                value={BUSINESS.priceRange}
              />
              <InfoRow
                icon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
                    <path d="M16 3h5v5M21 3l-7 7M8 21H3v-5M3 21l7-7" />
                  </svg>
                }
                label="Services"
                value="Dine-in, takeaway and delivery"
              />
            </dl>

            <div className="flex flex-wrap gap-3 mt-8 pt-8 border-t border-[#D5A624]/30">
              <a
                href={BUSINESS.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#650C16] text-white text-sm font-semibold hover:bg-[#4a0810] transition"
              >
                <MapPinIcon className="w-4 h-4" />
                Get Directions
              </a>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#650C16] text-[#650C16] text-sm font-semibold hover:bg-[#650C16] hover:text-white transition"
              >
                <PhoneIcon className="w-4 h-4" />
                Call Now
              </a>
              <WhatsAppButton label="WhatsApp Us" size="md" />
            </div>
          </div>

          {/* RIGHT: map */}
          <div className="relative rounded-3xl overflow-hidden border border-black/5 shadow-md min-h-[420px] bg-[#171717]">
            <iframe
              title="Desi Cafeteria location on Google Maps"
              src="https://www.google.com/maps?q=Al+Rashidiya+1+Ajman&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 420 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            {/* Fallback / overlay link */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
              <div className="bg-white/95 backdrop-blur rounded-xl px-4 py-3 shadow-lg flex-1">
                <div className="text-[10px] uppercase tracking-[0.25em] text-[#D5A624] font-semibold mb-1">
                  Desi Cafeteria
                </div>
                <div className="text-xs text-[#171717] leading-snug">
                  Opposite Falcon Towers, Al Rashidiya 1, Ajman
                </div>
              </div>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-4 py-3 rounded-xl bg-[#650C16] text-white text-xs font-semibold hover:bg-[#4a0810] transition shadow-lg"
              >
                Open Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="w-10 h-10 rounded-full bg-[#D5A624]/15 text-[#650C16] flex items-center justify-center flex-none">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-[10px] uppercase tracking-[0.25em] text-[#555] font-semibold mb-1">
          {label}
        </div>
        <div className="text-[#171717] text-sm sm:text-base font-medium break-words">{value}</div>
      </div>
    </div>
  );
}
