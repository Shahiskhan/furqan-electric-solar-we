import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { Reveal } from "@/components/motion/Reveal";
import { useT } from "@/i18n";

const businessAreas = [
  "Solar Panels", "Solar Inverters", "Batteries", "VFD Drives", "Electrical Products", "Agricultural Machinery",
];

export function CompanyIntro() {
  const t = useT();
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24" aria-labelledby="intro-heading">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="eyebrow">
            <span className="size-1.5 rounded-full bg-electric" aria-hidden="true" />
            {t("Who We Are")}
          </span>
          <h2
            id="intro-heading"
            className="mt-4 text-[1.75rem] font-700 leading-[1.12] sm:text-4xl lg:text-[2.6rem]"
          >
            {t("About Furqan Electric and Solar")}
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-slate-muted sm:text-base">
            {t("Furqan Electric and Solar Energy System (SMC) Private Limited is based in Kamar Mushani, Mianwali, Punjab, Pakistan. Its listed areas include solar, electrical, industrial and agricultural products.")}
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {businessAreas.map((area) => <span key={area} className="rounded-full border border-hairline bg-mist px-3.5 py-2 text-xs font-500 text-navy">{t(area)}</span>)}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-slate-muted">
            {t("Product models, specifications, manufacturing or assembly status, availability and service coverage are confirmed on inquiry.")}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/about"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-6 text-[13.5px] font-600 text-white transition hover:bg-navy-700"
            >
              {t("About our company")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              to="/manufacturing"
              className="inline-flex h-11 items-center rounded-full border border-navy/15 px-6 text-[13.5px] font-600 text-navy transition hover:bg-mist"
            >
              {t("Ask about availability")}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative">
          <div className="relative overflow-hidden rounded-3xl border border-hairline shadow-lift">
            <SmartImage
              photo="workshopFloor"
              alt={t("Illustrative stock photograph of an engineer reviewing electrical project drawings")}
              sizes="(min-width: 1024px) 50vw, 100vw"
              wrapperClassName="aspect-[4/3] sm:aspect-[5/4]"
            />
            <span className="absolute right-4 bottom-4 rounded-full border border-white/25 bg-navy-900/75 px-3 py-1.5 text-[10px] font-600 tracking-wide text-white backdrop-blur-sm">
              {t("Illustrative stock photography")}
            </span>
          </div>
          <div className="absolute -bottom-6 -left-4 max-w-[15rem] rounded-2xl border border-hairline bg-white p-5 shadow-soft sm:-left-6">
            <p className="font-display text-lg font-700 leading-snug text-navy">{t("Solar · Industrial · Lighting")}</p>
            <p className="mt-1 text-[12px] leading-snug text-slate-muted">
              {t("Ask about current product and service availability")}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
