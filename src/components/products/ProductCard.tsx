import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SmartImage } from "@/components/ui/smart-image";
import { getCategoryById, type Product } from "@/data/products";
import { buildWhatsAppLink, productInquiryMessage } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const t = useT();
  const category = getCategoryById(product.category);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white transition-[box-shadow,transform,border-color] duration-400 ease-[var(--ease-out-expo)]",
        "hover:-translate-y-1 hover:border-navy/15 hover:shadow-lift",
      )}
    >
      <Link
        to={`/products/${product.slug}`}
        className="relative block overflow-hidden bg-mist focus-visible:outline-none"
        aria-label={`${t("View details for")} ${t(product.name)}`}
      >
        <SmartImage
          src={product.image}
          alt={t(product.imageAlt)}
          wrapperClassName={compact ? "aspect-[4/3]" : "aspect-[5/4]"}
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
        />
        <span className="absolute top-3 left-3">
          <Badge tone="outline" className="bg-white/90 backdrop-blur-sm">
            {t(category?.shortName ?? "Product")}
          </Badge>
        </span>
        <span
          title={t(product.imageCaption ?? "Illustrative reference image; exact supplied model may differ.")}
          className="absolute right-3 bottom-3 rounded-full border border-white/25 bg-navy-900/75 px-2.5 py-1 text-[9px] font-600 tracking-wide text-white backdrop-blur-sm"
        >
          {t("Reference image")}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-600 uppercase tracking-[0.14em] text-electric-600">
          {product.model ? <>{t("Model")} {product.model}</> : t("Contact us for current models")}
        </p>
        <h3 className="mt-1.5 text-[17px] font-700 leading-snug text-navy">
          <Link to={`/products/${product.slug}`} className="hover:text-electric-600">
            {t(product.name)}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-slate-muted">
          {t(product.shortDescription)}
        </p>

        <div className="mt-auto flex items-center gap-2 pt-5">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-navy text-[12.5px] font-600 text-white transition hover:bg-navy-700"
          >
            {t("View Details")}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
          <a
            href={buildWhatsAppLink(productInquiryMessage(t(product.name), product.model))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t("Request a quote for")} ${t(product.name)} ${t("on WhatsApp")}`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-navy/12 px-3.5 text-[12.5px] font-600 text-navy transition hover:border-[#25D366]/50 hover:bg-[#25D366]/10 hover:text-[#128C4B]"
          >
            <MessageCircle className="size-3.5" aria-hidden="true" />
            {t("Quote")}
          </a>
        </div>
      </div>
    </article>
  );
}
