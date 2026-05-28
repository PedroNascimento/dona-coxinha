import FloatingWhatsAppButton from "@/components/FloatingWhatsAppButton";
import FloatingAvatar from "@/components/FloatingAvatar";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FlavorsSection from "@/components/FlavorsSection";
import KitsSection from "@/components/KitsSection";
import HowToOrderSection from "@/components/HowToOrderSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Botões flutuantes — visíveis em toda a página */}
      <FloatingWhatsAppButton />
      <FloatingAvatar />

      {/* Estrutura da página */}
      <main>
        <Header />
        <HeroSection />
        <FlavorsSection />
        <KitsSection />
        <HowToOrderSection />
        <Footer />
      </main>
    </>
  );
}
