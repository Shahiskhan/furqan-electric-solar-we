import { ArrowRight } from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaBand } from "@/components/layout/AnnouncementBar";
import { faqs } from "@/data/company";
import { useT } from "@/i18n";

const orderChecks = [
  "Exact product name and model",
  "Current technical datasheet and verified ratings",
  "Manufacturing, assembly, distribution or supply status",
  "Availability, current price and delivery terms",
  "Service scope and location coverage, if needed",
];

export default function WhyUsPage() {
  const t = useT();
  return (
    <>
      <Seo
        title="Why Choose Us"
        description="Browse the listed product categories and contact Furqan Electric to confirm current specifications, availability and service scope."
        path="/why-us"
      />
      <PageHeader
        eyebrow={t("Why Choose Us")}
        title={t("Clear product information and direct contact")}
        description={t("Product specifications, supply status and service availability are confirmed for each inquiry.")}
        crumbs={[{ label: t("Why Choose Us") }]}
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("Product Information")}
            title={t("Details to confirm before placing an order")}
            description={t("Ask us for current product information and review the quotation terms for the exact item you need.")}
          />
          <Reveal className="mt-10 rounded-2xl border border-hairline bg-white p-6 sm:p-8">
            <ul className="grid gap-4 sm:grid-cols-2">
              {orderChecks.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-ink"><span className="mt-1 size-2 shrink-0 rounded-full bg-electric" aria-hidden="true" />{t(item)}</li>)}
            </ul>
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
              {t("Cannot find what you need here? Contact us by phone or WhatsApp and ask about your requirement.")}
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
        title="Have a question about a product or service?"
        description="Send the item and location so the team can confirm availability, specifications and relevant terms."
      />
    </>
  );
}
