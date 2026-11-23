import { Link } from "react-router-dom";
import { ArrowRight, Boxes, Factory, PackageCheck, Wrench } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SmartImage } from "@/components/ui/smart-image";
import { CtaBand } from "@/components/layout/AnnouncementBar";
import { useT } from "@/i18n";

const statuses = [
  { icon: Factory, title: "Manufactured", text: "Ask us to confirm who manufactures the specific product." },
  { icon: Wrench, title: "Assembled", text: "Assembly status and scope are confirmed for each product or project." },
  { icon: Boxes, title: "Distributed", text: "Distribution status and brand details are confirmed on inquiry." },
  { icon: PackageCheck, title: "Supplied", text: "Current availability and supply terms are confirmed before ordering." },
];

export default function ManufacturingPage() {
  const t = useT();
  return <>
    <Seo
      title="Manufacturing & Assembly"
      description="Ask Furqan Electric and Solar Energy System to confirm whether a specific product is manufactured, assembled, distributed or supplied, along with verified specifications and availability."
      path="/manufacturing"
    />
    <PageHeader
      eyebrow={t("Manufacturing")}
      title={t("Manufacturing, assembly and supply status")}
      description={t("Product status varies. Ask our team to confirm whether an item is manufactured, assembled, distributed or supplied before you place an order.")}
      crumbs={[{ label: t("Manufacturing") }]}
    />

    <section className="bg-white py-16 sm:py-20">
      <div className="container-page">
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statuses.map(({ icon: Icon, title, text }) => <StaggerItem key={title} className="h-full">
            <article className="h-full rounded-2xl border border-hairline bg-white p-6 shadow-soft">
              <Icon className="size-6 text-electric" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-700 text-navy">{t(title)}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">{t(text)}</p>
            </article>
          </StaggerItem>)}
        </Stagger>

        <div className="mt-8 grid items-center gap-6 rounded-3xl border border-hairline bg-mist p-5 sm:p-7 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="overflow-hidden rounded-2xl border border-hairline bg-white">
            <SmartImage
              photo="assemblyBench"
              alt={t("Illustrative stock photograph; it does not show Furqan Electric's facility, staff or equipment.")}
              sizes="(min-width: 1024px) 35vw, 100vw"
              wrapperClassName="aspect-[4/3]"
            />
          </div>
          <div>
            <p className="eyebrow">{t("Product Information")}</p>
            <h2 className="mt-3 text-2xl font-700 text-navy">{t("Confirm the details for each item")}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              {t("This website does not assume that every listed product is made or assembled in-house. Contact us to confirm the specific product's status, current datasheet, availability and quotation terms.")}
            </p>
            <p className="mt-3 text-[11.5px] leading-relaxed text-slate-muted/80">
              {t("Illustrative stock photography only; it does not depict the company's facility, staff, equipment or inventory.")}
            </p>
            <Link to="/contact" className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-navy px-6 text-sm font-600 text-white transition hover:bg-navy-700">
              {t("Ask about a product")}
              <ArrowRight className="size-4 rtl-flip" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
    <CtaBand title="Need product or assembly information?" description="Send us the item and project details; our team can confirm current options, status and terms." />
  </>;
}
