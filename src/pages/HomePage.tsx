import { Seo } from "@/components/seo/Seo";
import { Hero } from "@/components/sections/Hero";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { CategoryShowcase } from "@/components/sections/CategoryShowcase";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { CompanyIntro } from "@/components/sections/CompanyIntro";
import { ManufacturingStrip } from "@/components/sections/ManufacturingStrip";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { QualitySection } from "@/components/sections/QualitySection";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { ContactInfo } from "@/components/sections/ContactInfo";
import { CtaBand } from "@/components/layout/AnnouncementBar";

export default function HomePage() {
  return (
    <>
      <Seo
        title="Solar Inverters, VFD Drives & Electrical Equipment"
        description="Furqan Electric and Solar Energy System (SMC) Private Limited supplies solar inverters, VFD drives, LED lighting and industrial electrical equipment with in-house assembly and testing."
        path="/"
      />
      <Hero />
      <StatsStrip />
      <CategoryShowcase />
      <FeaturedProducts />
      <CompanyIntro />
      <ManufacturingStrip />
      <WhyChooseUs />
      <QualitySection />
      <CtaBand />
      <GalleryPreview />
      <ContactInfo />
    </>
  );
}
