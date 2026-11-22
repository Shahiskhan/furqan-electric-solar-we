import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { SmartImage } from "@/components/ui/smart-image";
import { galleryItems } from "@/data/company";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

const previewItems = galleryItems.filter((item) => item.photo !== "workshopFloor").slice(0, 5);

export function GalleryPreview() {
  const t = useT();
  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="gallery-preview-heading">
      <div className="container-page">
        <SectionHeading
          eyebrow={t("Visual Reference")}
          title={<span id="gallery-preview-heading">{t("Electrical work, warehouse spaces and solar")}</span>}
          description="Illustrative stock photography that provides context for our electrical and solar product ranges."
          action={
            <Link
              to="/gallery"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-navy/15 px-5 text-[13.5px] font-600 text-navy transition hover:bg-mist"
            >
              {t("Open full gallery")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
          {previewItems.map((item, index) => (
            <motion.figure
              key={item.photo}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-hairline",
                index === 0 && "lg:col-span-2 lg:row-span-2",
              )}
            >
              <SmartImage
                photo={item.photo}
                alt={t(item.alt)}
                sizes={index === 0
                  ? "(min-width: 1024px) 50vw, 100vw"
                  : "(min-width: 1024px) 25vw, 50vw"}
                wrapperClassName={index === 0 ? "aspect-square lg:aspect-auto lg:h-full" : "aspect-[4/3]"}
                className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-900/85 via-navy-900/25 to-transparent p-4">
                <p className="text-[12.5px] font-600 text-white">{t(item.title)}</p>
                <p className="text-[10px] tracking-[0.14em] uppercase text-solar">{t(item.category)}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <p className="mt-5 text-[11.5px] text-slate-muted/80">
          Illustrative stock photography, not photographs of Furqan Electric facilities, staff,
          products or projects.
        </p>
      </div>
    </section>
  );
}
