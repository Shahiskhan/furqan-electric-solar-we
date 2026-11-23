import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MessageCircle, Phone, ArrowRight } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { ProductExplorer } from "@/components/products/ProductExplorer";
import { CtaBand } from "@/components/layout/AnnouncementBar";
import { categories, type CategoryId } from "@/data/products";
import { buildTelLink, buildWhatsAppLink, generalInquiryMessage } from "@/lib/contact";
import { useT } from "@/i18n";

const validIds = new Set(categories.map((category) => category.id));

export default function ProductsPage() {
  const t = useT();
  const [searchParams] = useSearchParams();
  const param = searchParams.get("category");
  const initialCategory = param && validIds.has(param as CategoryId) ? (param as CategoryId) : "all";
  const [activeId, setActiveId] = useState<string>(initialCategory);

  useEffect(() => {
    setActiveId(initialCategory);
  }, [initialCategory]);

  const activeCategory = categories.find((category) => category.id === activeId);

  return (
    <>
      <Seo
        title="Solar, Electrical, Industrial & Agricultural Products"
        description="Browse solar, electrical, industrial and agricultural product categories from Furqan Electric and Solar Energy System. Confirm current models, specifications and availability with the team."
        path="/products"
      />
      <PageHeader
        eyebrow={t("Product Catalogue")}
        title={t("Solar, electrical, industrial and agricultural product range")}
        description={t("Filter by category or search by product name. Contact us for current models, verified specifications and availability.")}
        crumbs={[{ label: "Products" }]}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="container-page">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-700 text-navy sm:text-2xl">
                {activeCategory ? t(activeCategory.name) : t("All Product Categories")}
              </h2>
              <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-slate-muted">
                {activeCategory
                  ? t(activeCategory.description)
                  : t("Browse solar, electrical, industrial and agricultural product categories. Ask us about current availability.")}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={buildWhatsAppLink(generalInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 text-[12.5px] font-600 text-white transition hover:brightness-95"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {t("Ask on WhatsApp")}
              </a>
              <a
                href={buildTelLink()}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-navy/15 px-4 text-[12.5px] font-600 text-navy transition hover:bg-mist"
              >
                <Phone className="size-4" aria-hidden="true" />
                {t("Call")}
              </a>
            </div>
          </div>

          <ProductExplorer initialCategory={initialCategory} />

          <div className="mt-16 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-hairline bg-mist px-6 py-6 text-center">
            <p className="text-[13.5px] text-slate-muted">
              {t("Looking for a specific model or brand not listed here?")}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-[13px] font-600 text-electric-600 transition hover:text-navy"
            >
              {t("Send us the details")}
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
