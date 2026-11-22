import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { useT } from "@/i18n";

interface Crumb {
  label: string;
  href?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs = [],
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
}) {
  const t = useT();
  return (
    <section className="relative overflow-hidden border-b border-hairline bg-navy pt-12 pb-14 sm:pt-16 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(22,138,197,0.32),transparent_52%),radial-gradient(circle_at_88%_90%,rgba(245,201,40,0.14),transparent_48%)]"
      />
      <div className="container-page relative">
        <nav aria-label={t("Breadcrumb")} className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-white/55">
            <li>
              <Link to="/" className="inline-flex items-center gap-1 transition hover:text-white">
                <Home className="size-3.5" aria-hidden="true" />
                {t("Home")}
              </Link>
            </li>
            {crumbs.map((crumb) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                <ChevronRight className="size-3.5 text-white/30 rtl-flip" aria-hidden="true" />
                {crumb.href ? (
                  <Link to={crumb.href} className="transition hover:text-white">
                {t(crumb.label)}
                  </Link>
                ) : (
                  <span className="text-white/80" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        {eyebrow && (
          <span className="eyebrow text-solar">
            <span className="size-1.5 rounded-full bg-solar" aria-hidden="true" />
            {t(eyebrow)}
          </span>
        )}
        <h1 className="mt-4 max-w-3xl text-[2rem] font-700 leading-[1.08] text-white sm:text-5xl">
          {typeof title === "string" ? t(title) : title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:text-lg">
            {t(description)}
          </p>
        )}
      </div>
    </section>
  );
}
