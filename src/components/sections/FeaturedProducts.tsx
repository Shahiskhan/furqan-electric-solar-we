import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCarousel } from "@/components/products/ProductCarousel";
import { featuredProducts } from "@/data/products";
import { useT } from "@/i18n";

export function FeaturedProducts() {
  const t = useT();
  return (
    <section className="bg-mist py-20 sm:py-24" aria-labelledby="featured-heading">
      <div className="container-page">
        <SectionHeading
          eyebrow={t("Featured Products")}
          title={<span id="featured-heading">{t("Equipment our customers ask for most")}</span>}
          description="Selected lines for solar installations, motor control and lighting projects. Specifications shown are illustrative and confirmed at quotation."
          action={
            <Link
              to="/products"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-5 text-[13.5px] font-600 text-white transition hover:bg-navy-700"
            >
              View full catalogue
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-12">
          <ProductCarousel products={featuredProducts} />
        </div>
      </div>
    </section>
  );
}
