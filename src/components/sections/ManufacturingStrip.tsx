import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionTexture } from "@/components/ui/section-texture";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { capabilities, processSteps } from "@/data/company";
import { getIcon } from "@/lib/icons";
import { useT } from "@/i18n";

export function ManufacturingStrip() {
  const t = useT();
  return (
    <section
      className="relative overflow-hidden bg-navy py-20 text-white sm:py-24"
      aria-labelledby="manufacturing-heading"
    >
      <SectionTexture />
      <div className="container-page relative">
        <SectionHeading
          tone="dark"
          eyebrow={t("In-House Manufacturing")}
          title={<span id="manufacturing-heading">{t("Assembled, tested and documented before dispatch")}</span>}
          description="Our workshop handles assembly, wiring and functional testing for panels and selected luminaires — so quality is verified here, not assumed on site."
          action={
            <Link
              to="/manufacturing"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-[13.5px] font-600 text-white ring-1 ring-white/20 transition hover:bg-white/20"
            >
              Explore our facility
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />

        <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.slice(0, 6).map((item) => {
            const Icon = getIcon(item.icon);
            return (
              <StaggerItem key={item.title} className="h-full">
                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.08]">
                  <span className="grid size-11 place-items-center rounded-xl bg-linear-to-br from-solar/25 to-electric/30 text-solar">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[15.5px] font-700 text-white">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-white/60">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal delay={0.1} className="mt-12">
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <li
                key={step.step}
                className="relative rounded-2xl border border-white/10 bg-navy-800/60 p-5"
              >
                <span className="font-display text-2xl font-700 text-solar/90">{step.step}</span>
                <h4 className="mt-2 text-sm font-700 text-white">{step.title}</h4>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/55">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
