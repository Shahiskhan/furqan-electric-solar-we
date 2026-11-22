import { Link } from "react-router-dom";
import { ArrowRight, Target, Compass, Handshake, Lightbulb } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/layout/AnnouncementBar";
import { SmartImage } from "@/components/ui/smart-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/data/company";
import { site } from "@/config/site";
import { useT } from "@/i18n";

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    text: "Make dependable solar and industrial electrical equipment accessible to projects of every size, with technical guidance included as standard.",
  },
  {
    icon: Compass,
    title: "Our Approach",
    text: "Understand the load, the duty cycle and the site. Then recommend equipment that fits — nothing oversized, nothing under-specified.",
  },
  {
    icon: Handshake,
    title: "Our Commitment",
    text: "Stand behind what we supply. Support continues after dispatch with spares, guidance and commissioning assistance.",
  },
  {
    icon: Lightbulb,
    title: "Our Focus",
    text: "Energy efficiency. Solar generation, drive-based motor control and LED lighting all reduce running costs for our clients.",
  },
];

const capabilityStages = [
  { label: "Electrical supply", text: "A broad catalogue of everyday electrical equipment." },
  { label: "Industrial control", text: "Motor control equipment and panel assembly capability." },
  { label: "Solar systems", text: "Solar inverters and accessory ranges for varied applications." },
  { label: "Assembly & testing", text: "Selected equipment assembled and functionally tested in-house." },
  { label: "Project support", text: "Technical guidance for commercial, industrial and residential work." },
];

export default function AboutPage() {
  const t = useT();
  return (
    <>
      <Seo
        title="About Us"
        description="Learn about Furqan Electric and Solar Energy System (SMC) Private Limited — an electrical and solar equipment supplier with in-house assembly and testing capability."
        path="/about"
      />
      <PageHeader
        eyebrow={t("Our Company")}
        title={t("Electrical and solar expertise, under one roof")}
        description={site.legalName}
        crumbs={[{ label: t("About Us") }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-page grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="eyebrow">
              <span className="size-1.5 rounded-full bg-electric" aria-hidden="true" />
              {t("Who We Are")}
            </span>
            <h2 className="mt-4 text-[1.75rem] font-700 leading-[1.12] sm:text-4xl">
              {t("Built for projects where the equipment has to work")}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate-muted">
              <p>
                {t("Furqan Electric & Solar Energy System began as an electrical supply business and grew into a full-range supplier of solar systems, inverters, VFD drives, LED lighting and industrial electrical equipment.")}
              </p>
              <p>
                {t("Over time, our focus shifted from simply supplying stock to solving problems: helping clients size systems correctly, assembling panels in-house and testing equipment before it leaves our facility.")}
              </p>
              <p>
                {t("Today we work with contractors, manufacturers, facility teams and homeowners across Pakistan. We are a technical partner as much as a supplier.")}
              </p>
            </div>
            <Link
              to="/manufacturing"
              className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-navy px-6 text-[13.5px] font-600 text-white transition hover:bg-navy-700"
            >
              {t("See our manufacturing capability")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="space-y-4">
            <div className="overflow-hidden rounded-3xl border border-hairline shadow-soft">
              <SmartImage
                photo="assemblyBench"
                alt={t("Illustrative close-up photograph of hands working on an electronics circuit board")}
                sizes="(min-width: 1024px) 50vw, 100vw"
                wrapperClassName="aspect-[16/11]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl border border-hairline">
                <SmartImage
                  photo="solarInstallation"
                  alt={t("Illustrative photograph of a ground-mounted solar array")}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  wrapperClassName="aspect-square"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-hairline">
                <SmartImage
                  photo="warehouse"
                  alt={t("Illustrative photograph of organized warehouse shelving")}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  wrapperClassName="aspect-square"
                />
              </div>
            </div>
            <p className="text-[11.5px] leading-relaxed text-slate-muted/80">
              Illustrative stock photography, not photographs of Furqan Electric's facility,
              staff, products or projects.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24" aria-labelledby="pillars-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("What Drives Us")}
            title={<span id="pillars-heading">{t("Principles that shape how we work")}</span>}
            description={t("These are the four ideas our team returns to on every project.")}
          />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2">
            {pillars.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title} className="h-full">
                <div className="h-full rounded-2xl border border-hairline bg-white p-6 transition-shadow duration-300 hover:shadow-soft sm:p-7">
                  <span className="grid size-11 place-items-center rounded-xl bg-navy text-solar">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-[16px] font-700 text-navy">{t(title)}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-muted">{t(text)}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="timeline-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("Our Capabilities")}
            title={<span id="timeline-heading">{t("Support across electrical and solar projects")}</span>}
          />
          <Reveal className="mt-12">
            <ol className="relative space-y-0 border-l border-hairline pl-8">
              {capabilityStages.map((item) => (
                <li key={item.label} className="relative pb-9 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.15rem] top-1 grid size-4 place-items-center rounded-full border-2 border-electric bg-white"
                  />
                  <p className="font-display text-sm font-700 text-electric-600">{t(item.label)}</p>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-slate-ink">{t(item.text)}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24" aria-labelledby="process-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("How We Work")}
            title={<span id="process-heading">{t("A clear path from inquiry to delivery")}</span>}
          />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <StaggerItem key={step.step} className="h-full">
                <div className="h-full rounded-2xl border border-hairline bg-white p-6">
                  <span className="font-display text-2xl font-700 text-navy/20">{step.step}</span>
                  <h3 className="mt-2 text-[15px] font-700 text-navy">{t(step.title)}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-muted">
                    {t(step.description)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand
        title="Have a project on the drawing board?"
        description="Share the details and our team will help you specify the right equipment before you order."
      />
    </>
  );
}
