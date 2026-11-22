import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { getIcon } from "@/lib/icons";
import type { ProductCategory } from "@/data/products";
import { useT } from "@/i18n";

export function CategoryCard({ category }: { category: ProductCategory }) {
  const t = useT();
  const Icon = getIcon(category.icon);

  return (
    <Link
      to={`/products?category=${category.id}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white transition-[box-shadow,transform,border-color] duration-400 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-navy/15 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2"
    >
      <div className="relative overflow-hidden">
        <SmartImage
          src={category.image}
          alt={t(category.imageAlt)}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          wrapperClassName="aspect-[16/10]"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-navy/55 via-navy/5 to-transparent opacity-70 transition-opacity duration-400 group-hover:opacity-90" />
        <span className="absolute top-3.5 left-3.5 grid size-9 place-items-center rounded-xl bg-white/95 text-navy shadow-sm backdrop-blur">
          <Icon className="size-4.5" aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[15.5px] font-700 leading-snug text-navy">{t(category.name)}</h3>
          <ArrowUpRight
            className="mt-0.5 size-4 shrink-0 text-electric transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
        <p className="mt-2 text-[13px] leading-relaxed text-slate-muted">{t(category.description)}</p>
      </div>
    </Link>
  );
}
