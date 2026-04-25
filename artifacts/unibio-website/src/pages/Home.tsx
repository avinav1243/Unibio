import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BioBankSection from "@/components/BioBankSection";
import EducationSection from "@/components/EducationSection";
import QualitySection from "@/components/QualitySection";
import ServicesSection from "@/components/ServicesSection";
import ProductsSection from "@/components/ProductsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <BioBankSection />
        <EducationSection />
        <QualitySection />
        <ServicesSection />
        <ProductsSection />
      </main>
      <Footer />
    </div>
  );
}
