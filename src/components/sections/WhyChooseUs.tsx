import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { values } from "@/data/company";
import { getIcon } from "@/lib/icons";
import { useT } from "@/i18n";

export function WhyChooseUs({ limit = 6 }: { limit?: number }) {
  const t = useT();
  const shown = values.slice(0, limit);

  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="why-heading">
      <div className="container-page">
        <SectionHeading
          eyebrow={t("Why Choose Us")}
          title={<span id="why-heading">{t("Reliability that shows up in the details")}</span>}
          description="Clients stay with us because the equipment is right the first time, and there is someone technical on the line when questions come up."
        />

        <Stagger className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((value) => {
            const Icon = getIcon(value.icon);
            return (
              <StaggerItem key={value.title} className="h-full bg-white">
                <div className="group h-full p-6 transition-colors duration-300 hover:bg-mist/60 sm:p-7">
                  <span className="grid size-11 place-items-center rounded-xl bg-mist text-navy transition-colors duration-300 group-hover:bg-navy group-hover:text-solar">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[15.5px] font-700 text-navy">{value.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-muted">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        {limit < values.length && (
          <div className="mt-8">
            <Link
              to="/why-us"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-navy/15 px-6 text-[13.5px] font-600 text-navy transition hover:bg-mist"
            >
              See all reasons to work with us
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
