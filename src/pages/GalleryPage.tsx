import { useMemo, useState } from "react";
import { Seo } from "@/components/seo/Seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { SmartImage } from "@/components/ui/smart-image";
import { Lightbox } from "@/components/ui/lightbox";
import { CtaBand } from "@/components/layout/AnnouncementBar";
import { galleryCategories, galleryItems } from "@/data/company";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { Maximize2 } from "lucide-react";
import { useT } from "@/i18n";

export default function GalleryPage() {
  const t = useT();
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems = useMemo(
    () => (filter === "All" ? galleryItems : galleryItems.filter((item) => item.category === filter)),
    [filter],
  );

  return (
    <>
      <Seo
        title="Gallery"
        description="Illustrative stock photography of electrical work, warehouse spaces and solar installations."
        path="/gallery"
      />
      <PageHeader
        eyebrow={t("Gallery")}
        title={t("Illustrative views of electrical and solar work")}
        description={t("Licensed stock photography selected to show general electrical work, warehouse environments and solar installations.")}
        crumbs={[{ label: t("Gallery") }]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-page">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
            {galleryCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setFilter(category);
                  setActiveIndex(null);
                }}
                aria-pressed={filter === category}
                className={cn(
                  "h-9 shrink-0 rounded-full border px-4 text-[12.5px] font-600 transition",
                  filter === category
                    ? "border-navy bg-navy text-white"
                    : "border-navy/12 bg-white text-slate-muted hover:border-navy/25 hover:text-navy",
                )}
              >
                {t(category)}
              </button>
            ))}
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const index = galleryItems.findIndex((entry) => entry.photo === item.photo);
              return (
                <li key={item.photo}>
                  <motion.button
                    type="button"
                    layout
                    onClick={() => setActiveIndex(index)}
                    className="group relative block w-full overflow-hidden rounded-2xl border border-hairline bg-mist text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2"
                    aria-label={`${t("Open")} ${t(item.title)} ${t("in full screen")}`}
                  >
                    <SmartImage
                      photo={item.photo}
                      alt={t(item.alt)}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      wrapperClassName="aspect-[4/3]"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-navy-900/80 via-navy-900/10 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                    <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <Maximize2 className="size-4" aria-hidden="true" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 p-4">
                      <span className="block text-[13.5px] font-600 text-white">{t(item.title)}</span>
                      <span className="block text-[10px] uppercase tracking-[0.14em] text-solar">
                        {t(item.category)}
                      </span>
                    </span>
                  </motion.button>
                </li>
              );
            })}
          </ul>

          <p className="mt-8 text-[11.5px] leading-relaxed text-slate-muted/80">
            {t("These licensed stock photographs are illustrative only. They do not depict Furqan Electric's facility, staff, inventory, products or completed projects.")}
          </p>
        </div>
      </section>

      <Lightbox
        items={galleryItems}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />

      <CtaBand
        title="Need information about these images?"
        description="Contact us if you need information about a specific image or want to confirm whether a product or service is currently available."
      />
    </>
  );
}
