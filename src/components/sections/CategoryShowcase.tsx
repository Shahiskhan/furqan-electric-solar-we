import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { CategoryCard } from "@/components/products/CategoryCard";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { categories } from "@/data/products";
import { useT } from "@/i18n";

export function CategoryShowcase() {
  const t = useT();
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="categories-heading">
      <div className="container-page">
        <SectionHeading
          eyebrow={t("What We Supply")}
          title={
            <span id="categories-heading">
              A complete electrical and solar product range
            </span>
          }
          description="From rooftop solar inverters to heavy-duty drives and lighting, every category is backed by technical guidance and stocked fast-moving lines."
          action={
            <Link
              to="/products"
              className="inline-flex h-11 items-center gap-2 rounded-full border-navy/15 px-5 text-[13.5px] font-600 text-navy transition hover:border-navy/30 hover:bg-mist"
            >
              Browse all products
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <StaggerItem key={category.id} className="h-full">
              <CategoryCard category={category} />
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-6 flex items-center gap-2 rounded-xl bg-mist px-5 py-4 text-[13px] text-slate-muted">
          <ArrowUpRight className="size-4 shrink-0 text-electric" aria-hidden="true" />
          <p>
            Need something specific? Share your load schedule or bill and we will recommend a
            configuration — no obligation.
          </p>
        </div>
      </div>
    </section>
  );
}
