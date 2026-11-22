import { ArrowRight } from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaBand } from "@/components/layout/AnnouncementBar";
import { values, faqs } from "@/data/company";
import { getIcon } from "@/lib/icons";
import { useT } from "@/i18n";

const comparisons = [
  { label: "Technical sizing support", ours: true, typical: false },
  { label: "In-house assembly & testing", ours: true, typical: false },
  { label: "Documented test records", ours: true, typical: false },
  { label: "Direct WhatsApp engineering contact", ours: true, typical: false },
  { label: "National dispatch coverage", ours: true, typical: true },
  { label: "Post-sale spares support", ours: true, typical: true },
];

export default function WhyUsPage() {
  const t = useT();
  return (
    <>
      <Seo
        title="Why Choose Us"
        description="Why project teams choose Furqan Electric & Solar: technically accurate supply, in-house testing, engineering support and responsive communication."
        path="/why-us"
      />
      <PageHeader
        eyebrow={t("Why Choose Us")}
        title={t("A supplier that behaves like an engineering partner")}
        description={t("Correct specification up front, verified quality on dispatch and support that continues after the invoice.")}
        crumbs={[{ label: t("Why Choose Us") }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("Our Difference")}
            title={t("Six reasons project teams keep working with us")}
            description={t("Each of these comes from what our clients asked for — and what they were not getting elsewhere.")}
          />
          <Stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => {
              const Icon = getIcon(value.icon);
              return (
                <StaggerItem key={value.title} className="h-full">
                  <div className="group h-full rounded-2xl border border-hairline bg-white p-6 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7">
                    <span className="grid size-11 place-items-center rounded-xl bg-linear-to-br from-navy to-electric text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-[16px] font-700 text-navy">{t(value.title)}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-slate-muted">
                      {t(value.description)}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24" aria-labelledby="comparison-heading">
        <div className="container-page max-w-3xl">
          <SectionHeading
            align="left"
            eyebrow={t("Comparison")}
            title={<span id="comparison-heading">{t("What a partnership covers")}</span>}
            description={t("A typical buy-and-sell arrangement versus the way we work with project teams.")}
          />
          <Reveal className="mt-10">
            <div className="overflow-hidden rounded-2xl border border-hairline bg-white">
              <table className="w-full text-left text-[13.5px]">
                <caption className="sr-only">
                  {t("Comparison of Furqan Electric & Solar service versus a typical supplier")}
                </caption>
                <thead>
                  <tr className="border-b border-hairline bg-navy text-white">
                    <th scope="col" className="px-5 py-3.5 text-[12px] font-600 uppercase tracking-wider">
                      Capability
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-center text-[12px] font-600 uppercase tracking-wider">
                      Furqan
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-center text-[12px] font-600 uppercase tracking-wider text-white/60">
                      Typical
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((row) => (
                    <tr key={row.label} className="border-b border-hairline last:border-0">
                      <th scope="row" className="px-5 py-3.5 font-500 text-slate-ink">
                      {t(row.label)}
                      </th>
                      <td className="px-4 py-3.5 text-center">
                        <span
                          className={row.ours ? "font-700 text-[#128C4B]" : "text-slate-muted"}
                        >
                          {row.ours ? t("Yes") : "—"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-center text-slate-muted">
                        {row.typical ? t("Yes") : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24" aria-labelledby="faq-heading">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">
              <span className="size-1.5 rounded-full bg-electric" aria-hidden="true" />
              {t("Questions")}
            </span>
            <h2 id="faq-heading" className="mt-4 text-[1.75rem] font-700 leading-[1.12] sm:text-4xl">
              {t("Answers before you call")}
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-slate-muted">
              {t("Cannot find what you need here? Our team replies to WhatsApp messages during business hours.")}
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-navy/15 px-5 text-[13px] font-600 text-navy transition hover:bg-mist"
            >
              {t("Ask a different question")}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <Accordion.Root type="single" collapsible className="divide-y divide-hairline border-y border-hairline">
              {faqs.map((faq, index) => (
                <Accordion.Item key={faq.question} value={`item-${index}`} className="group">
                  <Accordion.Header>
                    <Accordion.Trigger className="flex w-full items-center justify-between gap-4 py-5 text-left text-[14.5px] font-600 text-navy transition hover:text-electric-600">
                      {t(faq.question)}
                      <ChevronDown
                        className="size-4 shrink-0 text-electric transition-transform duration-300 group-data-[state=open]:rotate-180"
                        aria-hidden="true"
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=open]:animate-[fadeIn_.25s_ease]">
                    <p className="pb-5 pe-8 text-[13.5px] leading-relaxed text-slate-muted">
                      {t(faq.answer)}
                    </p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Compare us on your next enquiry"
        description="Send one requirement and judge the response — sizing advice, lead time and pricing in a single reply."
      />
    </>
  );
}
