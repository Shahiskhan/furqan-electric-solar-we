import { ClipboardCheck, Headset, Wrench, Sun, BatteryCharging, Settings2, Zap, SearchCheck, CircleHelp, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { Seo } from "@/components/seo/Seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBand } from "@/components/layout/AnnouncementBar";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { buildTelLink, buildWhatsAppLink } from "@/lib/contact";
import { useT } from "@/i18n";

const services = [
  { icon: Sun, title: "Solar System Installation" },
  { icon: Zap, title: "Solar Inverter Installation" },
  { icon: BatteryCharging, title: "Battery Installation and Replacement" },
  { icon: Settings2, title: "VFD Installation and Configuration" },
  { icon: Wrench, title: "Electrical Equipment Repairing" },
  { icon: ClipboardCheck, title: "Solar System Maintenance" },
  { icon: SearchCheck, title: "Electrical Troubleshooting" },
  { icon: Headset, title: "Technical Consultation" },
];

function serviceInquiry(title: string) {
  const isUrdu = document.documentElement.lang === "ur";
  return isUrdu
    ? `السلام علیکم، مجھے ${title} کے بارے میں معلومات درکار ہیں۔ براہِ کرم میرے مقام اور ضرورت کے مطابق دستیابی کی تصدیق کریں۔`
    : `Hello, I would like to ask about ${title}. Please confirm availability for my location and requirement.`;
}

export default function ServicesPage() {
  const t = useT();
  return <>
    <Seo title="Repairing & Services" description="Ask Furqan Electric and Solar Energy System about repair, installation, maintenance and technical support options. Service availability and coverage are confirmed for each requirement and location." path="/services" />
    <PageHeader
      eyebrow={t("Repairing & Services")}
      title={t("Ask about repairing and technical services")}
      description={t("Service availability, scope and coverage depend on the requirement and location. Contact our team to confirm before making plans.")}
      crumbs={[{ label: t("Repairing & Services") }]}
    />
    <section className="bg-white py-16 sm:py-20">
      <div className="container-page">
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-solar/50 bg-solar-50 p-5 text-sm leading-relaxed text-slate-ink">
          <CircleHelp className="mt-0.5 size-5 shrink-0 text-electric" aria-hidden="true" />
          <p>{t("These are enquiry categories, not a guarantee of service. Ask our team to confirm availability, service scope and location coverage.")}</p>
        </div>
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title }) => <StaggerItem key={title} className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-hairline bg-white p-6 shadow-soft">
              <Icon className="size-6 text-electric" aria-hidden="true" />
              <h2 className="mt-4 text-lg font-700 text-navy">{t(title)}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-muted">{t("Contact us to confirm whether this service is available for your requirement and location.")}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <a href={buildWhatsAppLink(serviceInquiry(t(title)))} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 text-xs font-600 text-white transition hover:brightness-95">
                  <MessageCircle className="size-4" aria-hidden="true" />{t("WhatsApp Inquiry")}
                </a>
                <a href={buildTelLink()} className="inline-flex h-10 items-center gap-2 rounded-full border border-navy/15 px-4 text-xs font-600 text-navy transition hover:bg-mist">
                  <Phone className="size-4" aria-hidden="true" />{t("Call Now")}
                </a>
              </div>
            </article>
          </StaggerItem>)}
        </Stagger>
        <div className="mt-8 text-center">
          <Link to="/contact" className="inline-flex h-12 items-center gap-2 rounded-full bg-navy px-6 text-sm font-600 text-white transition hover:bg-navy-700">
            {t("Contact Us")}
          </Link>
        </div>
      </div>
    </section>
    <CtaBand title="Need technical support?" description="Share the equipment and project location; our team will confirm available service options and next steps." />
  </>;
}
