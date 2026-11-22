import { ArrowRight, ClipboardCheck, Boxes, Wrench, Headset } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionTexture } from "@/components/ui/section-texture";
import { CtaBand } from "@/components/layout/AnnouncementBar";
import { capabilities, processSteps } from "@/data/company";
import { getIcon } from "@/lib/icons";
import { Link } from "react-router-dom";
import { useT } from "@/i18n";

const facilityImages = [
  {
    photo: "assemblyBench",
    alt: "Illustrative close-up photograph of hands working on an electronics circuit board",
    title: "Electronics assembly detail",
  },
  {
    photo: "workshopFloor",
    alt: "Illustrative photograph of an engineer reviewing electrical project drawings",
    title: "Engineering planning",
  },
  {
    photo: "warehouse",
    alt: "Illustrative photograph of organized warehouse shelving",
    title: "Warehouse storage",
  },
] as const;

const equipment = [
  "Assembly benches with dedicated wiring stations",
  "Load testing and calibration bench",
  "Torque and continuity checking tools",
  "Protection relay and control configuration kits",
  "Label printing and documentation systems",
  "Packing and dispatch verification area",
];

export default function ManufacturingPage() {
  const t = useT();
  return (
    <>
      <Seo
        title="Manufacturing & Quality"
        description="Inside Furqan Electric & Solar's in-house manufacturing capability: panel assembly, functional testing, quality documentation and dispatch review."
        path="/manufacturing"
      />
      <PageHeader
        eyebrow={t("Manufacturing")}
        title={t("In-house assembly, testing and quality control")}
        description={t("Our facility assembles control panels and selected luminaires, then tests each unit functionally before it is dispatched to your site.")}
        crumbs={[{ label: t("Manufacturing") }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <span className="eyebrow">
              <span className="size-1.5 rounded-full bg-electric" aria-hidden="true" />
              {t("Our Capability")}
            </span>
            <h2 className="mt-4 text-[1.75rem] font-700 leading-[1.12] sm:text-4xl">
              {t("Taking responsibility for what we supply")}
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-muted">
              {t("Manufacturing partners give us reach; our own workshop gives us control. In-house assembly and testing let us verify wiring, protection settings and thermal performance before equipment reaches the customer.")}
            </p>
            <ul className="mt-8 space-y-3">
              {equipment.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-slate-ink">
                  <ClipboardCheck className="mt-0.5 size-4 shrink-0 text-electric" aria-hidden="true" />
                  {t(item)}
                </li>
              ))}
            </ul>
            <div className="mt-9 grid grid-cols-3 gap-3">
              {[
                { icon: Boxes, label: "Assemble" },
                { icon: Wrench, label: "Test & calibrate" },
                { icon: Headset, label: "Support" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="rounded-xl border border-hairline bg-mist/60 px-3 py-3.5 text-center"
                >
                  <Icon className="mx-auto size-5 text-navy" aria-hidden="true" />
                  <p className="mt-2 text-[11.5px] font-600 text-navy">{t(label)}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-2 gap-3 sm:gap-4">
            {facilityImages.map((image) => (
              <figure
                key={image.photo}
                className="overflow-hidden rounded-2xl border border-hairline bg-white shadow-soft first:col-span-2"
              >
                <SmartImage
                  photo={image.photo}
                  alt={t(image.alt)}
                  sizes={image.photo === "assemblyBench"
                    ? "(min-width: 1024px) 45vw, 100vw"
                    : "(min-width: 1024px) 22vw, 50vw"}
                  wrapperClassName={image.photo === "assemblyBench" ? "aspect-[16/8]" : "aspect-[4/3]"}
                />
                <figcaption className="border-t border-hairline px-4 py-3 sm:px-5">
                  <p className="text-[12.5px] font-600 text-navy sm:text-[14px]">{t(image.title)}</p>
                </figcaption>
              </figure>
            ))}
            <p className="col-span-2 text-[11px] leading-relaxed text-slate-muted/80">
              {t("Illustrative stock photography only; these images do not depict the company's facility, staff, equipment or inventory.")}
            </p>
          </Reveal>
        </div>
      </section>

      <section
        className="relative overflow-hidden bg-navy py-20 text-white sm:py-24"
        aria-labelledby="qc-heading"
      >
        <SectionTexture />
        <div className="container-page relative">
          <SectionHeading
            tone="dark"
            eyebrow={t("Quality Control")}
            title={<span id="qc-heading">{t("Six checks between component and dispatch")}</span>}
            description={t("Nothing leaves unverified. Each stage has an owner, a checklist and a record.")}
          />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = getIcon(item.icon);
              return (
                <StaggerItem key={item.title} className="h-full">
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.08]">
                    <Icon className="size-5 text-solar" aria-hidden="true" />
                    <h3 className="mt-4 text-[15px] font-700 text-white">{t(item.title)}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/60">
                      {t(item.description)}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="workflow-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("Production Workflow")}
            title={<span id="workflow-heading">{t("How a project moves through our facility")}</span>}
          />
          <Reveal className="mt-12">
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, index) => (
                <li key={step.step} className="relative rounded-2xl border border-hairline bg-mist/45 p-6">
                  <span className="font-display text-[2rem] font-700 leading-none text-navy/15">
                    {step.step}
                  </span>
                  <h3 className="mt-3 text-[15px] font-700 text-navy">{t(step.title)}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-slate-muted">
                    {t(step.description)}
                  </p>
                  {index < processSteps.length - 1 && (
                    <ArrowRight
                      className="absolute -right-3 top-1/2 hidden size-4 -translate-y-1/2 text-electric lg:block"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="mt-10 text-center">
            <Link
              to="/contact"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-navy px-7 text-sm font-600 text-white transition hover:bg-navy-700"
            >
              {t("Discuss a custom assembly")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Need panels or luminaires assembled to spec?"
        description="Send your drawing, BOM or load list and we will quote assembly and testing at our facility."
      />
    </>
  );
}
