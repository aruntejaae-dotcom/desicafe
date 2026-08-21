import { Navbar, MobileBottomBar, FloatingWhatsApp } from "./components/Nav";
import { Hero } from "./components/Hero";
import { SignatureDishes } from "./components/Dishes";
import { SpecialOffers } from "./components/Offers";
import { WhyChoose } from "./components/WhyChoose";
import { About } from "./components/About";
import { Gallery } from "./components/Gallery";
import { Reviews } from "./components/Reviews";
import { HowToOrder } from "./components/HowToOrder";
import { Contact } from "./components/Contact";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFF8EC] text-[#171717] font-sans">
      {/* Skip link for accessibility */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#650C16] focus:text-white focus:rounded"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <SignatureDishes />
        <SpecialOffers />
        <WhyChoose />
        <About />
        <Gallery />
        <Reviews />
        <HowToOrder />
        <Contact />
        <FinalCTA />
      </main>

      <Footer />

      {/* Floating contact (desktop FAB + mobile bottom bar) */}
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}
