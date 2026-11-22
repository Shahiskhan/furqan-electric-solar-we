import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { categories, getCategoryById, products, type CategoryId } from "@/data/products";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

type Filter = CategoryId | "all";

export function ProductExplorer({ initialCategory = "all" }: { initialCategory?: Filter }) {
  const t = useT();
  const [category, setCategory] = useState<Filter>(initialCategory);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "all" || product.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        product.name,
        t(product.name),
        product.model,
        product.shortDescription,
        t(product.shortDescription),
        product.category,
        t(getCategoryById(product.category)?.name ?? ""),
        ...product.features,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  return (
    <div>
      <div className="flex flex-col gap-5 rounded-2xl border border-hairline bg-white p-4 shadow-soft sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-slate-muted"
            aria-hidden="true"
          />
          <label htmlFor="product-search" className="sr-only">
            {t("Search products")}
          </label>
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("Search by name, model or feature")}
            className="h-11 w-full rounded-full border border-hairline bg-mist pr-10 pl-11 text-sm text-slate-ink outline-none transition placeholder:text-slate-muted/70 focus:border-electric focus:bg-white focus:ring-4 focus:ring-electric/12"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={t("Clear search")}
              className="absolute top-1/2 right-3 grid size-6 -translate-y-1/2 place-items-center rounded-full text-slate-muted transition hover:bg-white hover:text-navy"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-muted">
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          <span>
            {t("Showing")} <strong className="font-600 text-navy">{filtered.length}</strong> {t("of")} {products.length} {t("products")}
          </span>
        </div>
      </div>

      <div className="no-scrollbar mt-5 -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {[{ id: "all" as const, name: "All Products", shortName: "All" }, ...categories].map(
          (item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id as Filter)}
              aria-pressed={category === item.id}
              className={cn(
                "h-9 shrink-0 rounded-full border px-4 text-[12.5px] font-600 transition",
                category === item.id
                  ? "border-navy bg-navy text-white"
                  : "border-navy/12 bg-white text-slate-muted hover:border-navy/25 hover:text-navy",
              )}
            >
              {t(item.shortName)}
            </button>
          ),
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-navy/15 bg-mist/60 px-6 py-16 text-center">
          <h3 className="text-lg font-700 text-navy">{t("No products match your search")}</h3>
          <p className="mx-auto mt-2 max-w-sm text-sm text-slate-muted">
            {t("Try a different keyword, or clear the filters to view the full range.")}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-5 inline-flex h-10 items-center rounded-full bg-navy px-5 text-[13px] font-600 text-white transition hover:bg-navy-700"
          >
            {t("Reset filters")}
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
