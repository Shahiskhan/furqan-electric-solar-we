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
        title="Solar, Electrical, Industrial & Agricultural Products"
        description="Explore solar, electrical, industrial and agricultural product categories from Furqan Electric and Solar Energy System (SMC) Private Limited. Confirm current products and specifications with the team."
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
