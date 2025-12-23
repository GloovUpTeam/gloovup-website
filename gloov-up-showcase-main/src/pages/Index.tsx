import { Navbar } from "@/components/Navbar";
import { HeroSlider } from "@/components/HeroSlider";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { StatsSection } from "@/components/StatsSection";
import { PartnersMarquee } from "@/components/PartnersMarquee";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

import { Helmet } from "react-helmet-async";

const Index = () => {
  console.log("Rendering Index Page...");
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Helmet>
        <title>Gloov Up - Digital Growth Partner</title>
        <meta name="description" content="We build high-converting websites, powerful digital marketing systems, and smart AI automation using global best practices." />
      </Helmet>
      <Navbar />
      <HeroSlider />
      <PartnersMarquee />
      <ServicesSection />
      <StatsSection />
      <ProjectsSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
