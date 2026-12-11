import { CompaniesCarouselSection } from "@/global/components";
import {
  AboutSectionHome,
  Hero,
  LocationsSection,
  ServicesSection,
  SuccessCasesHomeSection,
} from "@/components/main";

export default function Home() {
  return (
    <main>
      <Hero />
      <CompaniesCarouselSection/> 
      <ServicesSection />
      <SuccessCasesHomeSection />
      <AboutSectionHome />
      <LocationsSection />
    </main>
  );
}
