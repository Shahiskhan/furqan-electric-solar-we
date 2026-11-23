import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { capabilities } from "@/data/company";
import { getIcon } from "@/lib/icons";
import { useT } from "@/i18n";

export function ManufacturingStrip() {
  const t = useT();
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24" aria-labelledby="manufacturing-heading">
      <div className="container-page">
        <SectionHeading
          tone="dark"
          eyebrow={t("Manufacturing & Assembly")}
          title={<span id="manufacturing-heading">{t("Product supply status is confirmed individually")}</span>}
          description={t("A listed product is not automatically manufactured or assembled in-house. Ask us to confirm its status and current specifications.")}
          action={<Link to="/manufacturing" className="inline-flex h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-[13.5px] font-600 text-white ring-1 ring-white/20 transition hover:bg-white/20">{t("Learn more")}<ArrowRight className="size-4 rtl-flip" aria-hidden="true" /></Link>}
        />
        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((item) => {
            const Icon = getIcon(item.icon);
            return <StaggerItem key={item.title} className="h-full">
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.045] p-5">
                <Icon className="size-5 text-solar" aria-hidden="true" />
                <h3 className="mt-3 text-[15px] font-700 text-white">{t(item.title)}</h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/65">{t(item.description)}</p>
              </div>
            </StaggerItem>;
          })}
        </Stagger>
      </div>
    </section>
  );
}
