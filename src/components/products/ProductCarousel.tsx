import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

/** Embla-powered product slider with keyboard and button controls. */
export function ProductCarousel({ products }: { products: Product[] }) {
  const t = useT();
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    skipSnaps: false,
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <ul className="-ml-5 flex touch-pan-y">
          {products.map((product) => (
            <li
              key={product.slug}
              className="min-w-0 shrink-0 grow-0 basis-[85%] pl-5 sm:basis-1/2 lg:basis-1/3"
            >
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 flex items-center justify-between gap-4">
        <p className="text-xs text-slate-muted">
          {t("Swipe or use the arrows to browse featured products.")}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={!canPrev}
            aria-label={t("Previous products")}
            className={cn(
              "grid size-10 place-items-center rounded-full border border-navy/15 text-navy transition",
              "hover:border-navy/30 hover:bg-mist disabled:cursor-not-allowed disabled:opacity-35",
            )}
          >
            <ChevronLeft className="size-4.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={!canNext}
            aria-label={t("Next products")}
            className={cn(
              "grid size-10 place-items-center rounded-full border border-navy/15 text-navy transition",
              "hover:border-navy/30 hover:bg-mist disabled:cursor-not-allowed disabled:opacity-35",
            )}
          >
            <ChevronRight className="size-4.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
