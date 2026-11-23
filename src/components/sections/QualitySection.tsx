import { BadgeCheck, ClipboardCheck, FileCheck2, PackageCheck, MapPin, CircleDollarSign } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { useT } from "@/i18n";

const checks = [
  { icon: PackageCheck, title: "Exact product and model", text: "Confirm the available brand and model for the item you need." },
  { icon: FileCheck2, title: "Verified specifications", text: "Request a current datasheet and check ratings against your requirement." },
  { icon: ClipboardCheck, title: "Manufacturing or supply status", text: "Confirm whether the specific product is manufactured, assembled, distributed or supplied." },
  { icon: BadgeCheck, title: "Current availability", text: "Ask the team to confirm availability before placing an order." },
  { icon: CircleDollarSign, title: "Price and terms", text: "Review the current quotation, delivery terms and any service scope." },
  { icon: MapPin, title: "Service location", text: "Confirm whether requested installation, repair or maintenance is available for your location." },
];

export function QualitySection() {
  const t = useT();
  return (
    <section className="relative overflow-hidden bg-mist py-20 sm:py-24" aria-labelledby="quality-heading">
      <div aria-hidden="true" className="absolute inset-0 dot-grid opacity-40" />
      <div className="container-page relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <span className="eyebrow"><span className="size-1.5 rounded-full bg-electric" aria-hidden="true" />{t("Before You Order")}</span>
          <h2 id="quality-heading" className="mt-4 text-[1.75rem] font-700 leading-[1.12] sm:text-4xl lg:text-[2.6rem]">{t("Confirm the details that matter")}</h2>
          <p className="mt-5 text-[15px] leading-relaxed text-slate-muted">{t("Where verified product information is not available, we do not publish estimated ratings. Ask our team to confirm the item and quotation details before ordering.")}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {checks.map(({ icon: Icon, title, text }) => <li key={title} className="rounded-2xl border border-hairline bg-white p-5">
              <Icon className="size-5 text-electric" aria-hidden="true" />
              <h3 className="mt-3.5 text-[14.5px] font-700 text-navy">{t(title)}</h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-muted">{t(text)}</p>
            </li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
