import { Link } from "react-router-dom";
import { ArrowRight, Target, Compass, Handshake, Lightbulb } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/layout/AnnouncementBar";
import { SmartImage } from "@/components/ui/smart-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/config/site";
import { useLanguage, useT } from "@/i18n";

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    text: "Make it easier for customers to learn about solar, electrical, industrial and agricultural product options.",
  },
  {
    icon: Compass,
    title: "Our Vision",
    text: "Help customers make informed decisions with current product details and clear inquiry channels.",
  },
  {
    icon: Handshake,
    title: "Our Commitment",
    text: "Confirm specifications, availability and supply status before a customer places an order.",
  },
  {
    icon: Lightbulb,
    title: "Our Focus",
    text: "Respond to customer questions about products and service availability.",
  },
];

const businessAreas = [
  "Solar Panels", "Solar Inverters", "Lithium Batteries", "Solar Accessories", "DC Cables", "AC Cables",
  "VFD Drives", "Electrical Products", "Industrial Electrical Equipment", "Agricultural Machinery", "Repairing & Services",
];

export default function AboutPage() {
  const t = useT();
  const { language } = useLanguage();
  return (
    <>
      <Seo
        title="About Us"
        description="Learn about Furqan Electric and Solar Energy System (SMC) Private Limited, its leadership, location and solar, electrical, industrial and agricultural product areas."
        path="/about"
      />
      <PageHeader
        eyebrow={t("Our Company")}
        title={t("About Furqan Electric and Solar")}
        description={language === "ur" ? site.urduLegalName : site.legalName}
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
              {t("Solar, electrical and industrial product areas")}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate-muted">
              <p>
                {t("Furqan Electric and Solar Energy System (SMC) Private Limited is based in Kamar Mushani, Mianwali, Punjab, Pakistan.")}
              </p>
              <p>
                {t("The company’s areas include solar energy products, electrical products, industrial electrical equipment and agricultural machinery. Product range, models and specifications are confirmed on inquiry.")}
              </p>
              <p>
                {t("Repairing, maintenance, installation and technical support availability is confirmed for each requirement and location.")}
              </p>
            </div>
            <Link
              to="/manufacturing"
              className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-navy px-6 text-[13.5px] font-600 text-white transition hover:bg-navy-700"
            >
              {t("Ask about products and services")}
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

      <section className="bg-white py-14 sm:py-18" aria-labelledby="leadership-heading">
        <div className="container-page">
          <div className="max-w-2xl rounded-2xl border border-hairline bg-mist p-6 sm:p-8">
            <p className="eyebrow">{t("Company Leadership")}</p>
            <h2 id="leadership-heading" className="mt-3 text-2xl font-700 text-navy">{t("Chief Executive Officer")}</h2>
            <p className="mt-2 text-lg font-600 text-slate-ink">{language === "ur" ? site.ceoUrdu : site.ceo}</p>
            <p className="mt-2 text-sm text-slate-muted">{language === "ur" ? site.locationUrdu : `${site.contact.addressLine1}, ${site.contact.addressLine2}`}</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="timeline-heading">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("Business Areas")}
            title={<span id="timeline-heading">{t("Products and services to ask us about")}</span>}
            description={t("Current availability, model information and service coverage are confirmed by our team.")}
          />
          <Reveal className="mt-10">
            <div className="flex flex-wrap gap-2.5">
              {businessAreas.map((area) => <span key={area} className="rounded-full border border-hairline bg-mist px-4 py-2 text-sm text-navy">{t(area)}</span>)}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Have a question about a product or service?"
        description="Share your requirement so the team can confirm available products, specifications and service scope."
      />
    </>
  );
}
