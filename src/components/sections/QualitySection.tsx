import { ShieldCheck, ClipboardCheck, Gauge, FileCheck2, PackageCheck, ThermometerSun } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { useT } from "@/i18n";

const checks = [
  {
    icon: PackageCheck,
    title: "Incoming inspection",
    text: "Components are checked against the project schedule before they enter assembly.",
  },
  {
    icon: ClipboardCheck,
    title: "Assembly checks",
    text: "Torque, labelling and wiring routing are verified at each build stage.",
  },
  {
    icon: ThermometerSun,
    title: "Load testing",
    text: "Units are run under load to confirm ratings, protection and thermal behaviour.",
  },
  {
    icon: Gauge,
    title: "Calibration & setup",
    text: "Drive parameters and protection settings are configured to the application.",
  },
  {
    icon: FileCheck2,
    title: "Documentation",
    text: "Test records, wiring schedules and datasheets accompany commercial dispatches.",
  },
  {
    icon: ShieldCheck,
    title: "Dispatch review",
    text: "A final visual and functional review is signed off before the unit leaves.",
  },
];

export function QualitySection() {
  const t = useT();
  return (
    <section className="relative overflow-hidden bg-mist py-20 sm:py-24" aria-labelledby="quality-heading">
      <div aria-hidden="true" className="absolute inset-0 dot-grid opacity-40" />
      <div className="container-page relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <span className="eyebrow">
            <span className="size-1.5 rounded-full bg-electric" aria-hidden="true" />
            {t("Quality & Reliability")}
          </span>
          <h2
            id="quality-heading"
            className="mt-4 text-[1.75rem] font-700 leading-[1.12] sm:text-4xl lg:text-[2.6rem]"
          >
            {t("Quality is a process, not a sticker")}
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-slate-muted">
            {t("Every unit we assemble moves through a documented check sequence. If something is not right, it is caught in our workshop before it causes downtime at your site.")}
          </p>
          <div className="mt-8 rounded-2xl border border-hairline bg-white p-6 shadow-soft">
            <p className="font-display text-3xl font-700 text-navy">6 stages</p>
            <p className="mt-1 text-[13px] text-slate-muted">
              {t("of checks from incoming components to dispatch review.")}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {checks.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                className="group relative overflow-hidden rounded-2xl border border-hairline bg-white p-5 transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-soft"
              >
                <span className="absolute top-4 right-4 font-display text-xs font-700 text-navy/15">
                  0{i + 1}
                </span>
                <Icon className="size-5 text-electric" aria-hidden="true" />
                <h3 className="mt-3.5 text-[14.5px] font-700 text-navy">{t(title)}</h3>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-muted">{t(text)}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
