import { MapPin, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/config/site";
import { buildTelLink, buildWhatsAppLink, generalInquiryMessage } from "@/lib/contact";
import { useLanguage, useT } from "@/i18n";

export function ContactInfo() {
  const t = useT();
  const { language } = useLanguage();
  const items = [
    {
      icon: MapPin,
      label: "Location",
      value: language === "ur" ? site.locationUrdu : `${site.contact.addressLine1}, ${site.contact.addressLine2}`,
      href: site.contact.mapsUrl,
      external: true,
    },
    {
      icon: Phone,
      label: "Phone 1",
      value: site.contact.phonePrimary,
      href: buildTelLink(),
    },
    {
      icon: Phone,
      label: "Phone 2",
      value: site.contact.phoneSecondary,
      href: buildTelLink(site.contact.phoneSecondary),
    },
  ];

  return (
    <section className="bg-white py-20 sm:py-24" aria-labelledby="contact-info-heading">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <SectionHeading
            eyebrow={t("Get in Touch")}
            title={<span id="contact-info-heading">{t("Talk to our team directly")}</span>}
            description={t("Send your requirement to ask about current product or service availability, verified specifications and pricing.")}
          />
          <a
            href={buildWhatsAppLink(generalInquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-600 text-white transition hover:brightness-95"
          >
            <MessageCircle className="size-4.5" aria-hidden="true" />
            {t("Start a WhatsApp conversation")}
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {items.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <div className="h-full rounded-2xl border border-hairline bg-mist/50 p-5 transition-colors hover:bg-mist">
                  <span className="grid size-9 place-items-center rounded-lg bg-white text-electric shadow-sm">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <p className="mt-3.5 text-[11px] font-600 uppercase tracking-[0.14em] text-slate-muted">
                    {t(label)}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      dir={label === "Location" ? (language === "ur" ? "rtl" : "ltr") : "ltr"}
                      className="mt-1 block text-[13.5px] font-500 leading-snug text-navy transition hover:text-electric-600"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 text-[13.5px] font-500 leading-snug text-navy">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <a
            href={site.contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-600 text-electric-600 transition hover:text-navy"
          >
            {t("View on map")}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </a>
          {!site.contact.mapLocationConfirmed && <p className="mt-2 text-[11px] leading-relaxed text-slate-muted">{t("Map search shows the locality only; exact business pin needs confirmation.")}</p>}
        </Reveal>
      </div>
    </section>
  );
}
