import { useState } from "react";
import { MessageCircle, MapPin, ArrowRight, Phone } from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/config/site";
import { buildTelLink, buildWhatsAppLink, generalInquiryMessage } from "@/lib/contact";
import { useLanguage, useT } from "@/i18n";

export default function ContactPage() {
  const t = useT();
  const { language } = useLanguage();
  const [mapFailed, setMapFailed] = useState(false);

  return (
    <>
      <Seo
        title="Contact Us"
        description="Contact Furqan Electric and Solar Energy System (SMC) Private Limited for solar inverters, VFD drives, LED lighting and electrical equipment quotations."
        path="/contact"
      />
      <PageHeader
        eyebrow={t("Contact Us")}
        title={t("Let's discuss your electrical or solar requirement")}
        description={t("Reach us by WhatsApp or phone for product guidance and quotations.")}
        crumbs={[{ label: "Contact" }]}
      />

      <section className="bg-mist py-14 sm:py-20">
        <div className="container-page grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          <Reveal className="space-y-4">
            <div className="rounded-3xl bg-navy p-6 text-white shadow-lift sm:p-8">
              <h2 className="text-lg font-700 text-white sm:text-xl">{t("Contact directly")}</h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/70">
                {t("Contact us directly with the product and quantity for a quicker reply.")}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={buildWhatsAppLink(generalInquiryMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-600 text-white transition hover:brightness-95"
                >
                  <MessageCircle className="size-4.5" aria-hidden="true" />
                  {t("WhatsApp")}
                </a>
                <a
                  href={buildTelLink()}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 text-sm font-600 text-white transition hover:bg-white/15"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {t("Call First Number")} <span dir="ltr">{site.contact.phonePrimary}</span>
                </a>
                <a href={buildTelLink(site.contact.phoneSecondary)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 text-sm font-600 text-white transition hover:bg-white/15">
                  <Phone className="size-4" aria-hidden="true" />
                  {t("Call Second Number")} <span dir="ltr">{site.contact.phoneSecondary}</span>
                </a>
              </div>
              <dl className="mt-6 space-y-3.5 border-t border-white/10 pt-5 text-[13px]">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-solar">{t("Address")}</dt>
                  <dd className="mt-1 text-white/85">
                    {language === "ur" ? site.locationUrdu : `${site.contact.addressLine1}, ${site.contact.addressLine2}`}
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-3xl border border-hairline bg-white">
              <div className="flex items-center gap-2 border-b border-hairline px-5 py-4">
                <MapPin className="size-4 text-electric" aria-hidden="true" />
                <p className="text-[13.5px] font-600 text-navy">{t("Company location")}</p>
              </div>
              {mapFailed ? (
                <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
                  <p className="text-[13px] text-slate-muted">
                    {t("The map could not be loaded. Open our location directly instead.")}
                  </p>
                </div>
              ) : (
                <iframe
                  title={t("Company location map")}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    `${site.contact.addressLine1}, ${site.contact.addressLine2}`,
                  )}&z=13&output=embed`}
                  className="h-64 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  onError={() => setMapFailed(true)}
                />
              )}
              <a
                href={site.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 px-5 py-4 text-[13px] font-600 text-navy transition hover:bg-mist"
              >
                {t("Open in Google Maps")}
                <ArrowRight className="size-4 text-electric" aria-hidden="true" />
              </a>
            </div>

            <p className="rounded-2xl border border-solar/40 bg-solar-50 px-4 py-3 text-[11.5px] leading-relaxed text-[#7a5d04]">
              {!site.contact.mapLocationConfirmed && t("Map search shows the locality only; exact business pin needs confirmation.")}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
