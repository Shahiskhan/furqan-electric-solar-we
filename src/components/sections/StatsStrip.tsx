import { Link } from "react-router-dom";
import { Activity, Lightbulb, Plug, Sun } from "lucide-react";
import { useT } from "@/i18n";

export function StatsStrip() {
  const t = useT();
  const ranges = [
    { icon: Sun, label: "Solar systems", category: "solar-inverters" },
    { icon: Activity, label: "Motor control", category: "vfd-drives" },
    { icon: Lightbulb, label: "LED lighting", category: "led-lighting" },
    { icon: Plug, label: "Electrical equipment", category: "electrical-products" },
  ] as const;

  return (
    <section aria-label={t("Core product ranges")} className="relative z-10 bg-white">
      <div className="container-page -mt-8 sm:-mt-10">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline shadow-lift lg:grid-cols-4">
          {ranges.map(({ icon: Icon, label, category }) => (
            <li key={label} className="bg-white">
              <Link
                to={`/products?category=${category}`}
                className="group flex h-full items-center gap-3 px-4 py-4 transition-colors hover:bg-mist sm:px-6 sm:py-5"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-electric-50 text-electric-600 transition-colors group-hover:bg-navy group-hover:text-solar">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-600 leading-snug text-navy sm:text-[13.5px]">
                    {t(label)}
                  </span>
                  <span className="mt-0.5 block text-[10px] font-500 text-slate-muted sm:text-[11px]">
                    {t("Explore range")}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
