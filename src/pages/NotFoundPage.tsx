import { Link } from "react-router-dom";
import { ArrowLeft, SearchX } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { navigation } from "@/config/site";
import { useT } from "@/i18n";

export default function NotFoundPage() {
  const t = useT();
  return (
    <>
      <Seo title="Page not found" noIndex path="/404" />
      <section className="bg-white py-24 sm:py-32">
        <div className="container-page max-w-2xl text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-mist text-electric">
            <SearchX className="size-7" aria-hidden="true" />
          </span>
          <p className="mt-6 font-display text-sm font-700 tracking-[0.18em] text-electric-600 uppercase">
            {t("404 — Not found")}
          </p>
          <h1 className="mt-3 text-3xl font-700 text-navy sm:text-4xl">
            {t("This page does not exist")}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-slate-muted">
            {t("The link may be outdated. Use the navigation below, or head back to the homepage.")}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <Link
              to="/"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-6 text-[13.5px] font-600 text-white transition hover:bg-navy-700"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {t("Back home")}
            </Link>
            <Link
              to="/products"
              className="inline-flex h-11 items-center rounded-full border border-navy/15 px-6 text-[13.5px] font-600 text-navy transition hover:bg-mist"
            >
              {t("Browse products")}
            </Link>
          </div>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-slate-muted">
            {navigation.slice(1).map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="transition hover:text-navy hover:underline">
                  {t(item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
