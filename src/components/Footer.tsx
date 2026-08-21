import { BUSINESS } from "../lib/constants";
import { WhatsAppIcon, PhoneIcon, MapPinIcon } from "./shared";

const FOOTER_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#menu", label: "Our Menu" },
  { href: "#offers", label: "Special Offers" },
  { href: "#about", label: "About Us" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#171717] text-white/80 pt-16 pb-28 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-full bg-[#D5A624] flex items-center justify-center">
                <span className="font-display text-xl font-bold text-[#650C16]">D</span>
              </div>
              <div>
                <div className="font-display text-white text-lg">Desi Cafeteria</div>
                <div className="text-[10px] tracking-[0.25em] uppercase text-[#E8C253]">Ajman</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              An affordable Indian, Mughlai and Indo-Chinese family restaurant in Al Rashidiya 1, Ajman — serving food that feels like home.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-display text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <MapPinIcon className="w-4 h-4 mt-1 text-[#D5A624] shrink-0" />
                <span>{BUSINESS.addressShort}</span>
              </li>
              <li className="flex gap-2">
                <PhoneIcon className="w-4 h-4 mt-1 text-[#D5A624] shrink-0" />
                <a href={`tel:${BUSINESS.phoneTel}`} className="hover:text-white">
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex gap-2">
                <WhatsAppIcon className="w-4 h-4 mt-1 text-[#D5A624] shrink-0" />
                <a
                  href={BUSINESS.whatsappShort}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  +971 56 166 6935
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-2 text-xs uppercase tracking-widest text-[#E8C253] hover:text-white"
                >
                  Open Google Maps
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-display text-lg mb-4">Explore</h4>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + hours */}
          <div>
            <h4 className="text-white font-display text-lg mb-4">Follow Us</h4>
            <div className="flex gap-3 mb-6">
              <SocialIcon href="https://instagram.com" label="Instagram">
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm5.5-3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />
              </SocialIcon>
              <SocialIcon href="https://facebook.com" label="Facebook">
                <path d="M13 22v-8h3l.5-4H13V7.5c0-1 .3-1.5 1.7-1.5H16V2.1A23 23 0 0 0 14 2c-2.4 0-4 1.5-4 4.2V10H7v4h3v8h3Z" />
              </SocialIcon>
              <SocialIcon href="https://tiktok.com" label="TikTok">
                <path d="M16 3v3.2a4.5 4.5 0 0 0 3.5 1.8v3.2a7.7 7.7 0 0 1-3.5-1v5.3a6 6 0 1 1-6-6v3.3a2.7 2.7 0 1 0 2.7 2.7V3H16Z" />
              </SocialIcon>
            </div>
            <div className="text-xs text-white/70">
              <div className="text-white/85 font-semibold mb-1">Hours</div>
              {BUSINESS.hours}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-white/65">
          <div>© {new Date().getFullYear()} Desi Cafeteria, Ajman. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Google Maps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:bg-[#D5A624] hover:text-[#171717] hover:border-[#D5A624] transition"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        {children}
      </svg>
    </a>
  );
}
