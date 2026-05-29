import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SobreSection from "@/components/SobreSection";
import AreasSection from "@/components/AreasSection";
import CasosSection from "@/components/CasosSection";
import DepoimentosSection from "@/components/DepoimentosSection";
import ContatoSection from "@/components/ContatoSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <SobreSection />
      <AreasSection />
      <CasosSection />
      <DepoimentosSection />
      <ContatoSection />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
