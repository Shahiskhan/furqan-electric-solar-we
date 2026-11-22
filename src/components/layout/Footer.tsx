import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, Linkedin, Facebook, Instagram } from "lucide-react";
import { LogoLockup } from "@/components/brand/Logo";
import { categories } from "@/data/products";
import { navigation, site } from "@/config/site";
import { buildMailLink, buildTelLink, buildWhatsAppLink, generalInquiryMessage } from "@/lib/contact";
import { useT } from "@/i18n";

export function Footer() {
  const t = useT();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-900 text-white">
      <h2 className="sr-only">{t("Site footer")}</h2>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(22,138,197,0.22),transparent_45%)]"
      />
      <div className="container-page relative">
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-white p-2 [width:fit-content]">
              <LogoLockup className="size-24 sm:size-24" />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              {t("Furqan Electric and Solar Energy System (SMC) Pvt. Ltd. supplies and manufactures solar inverters, VFD drives, LED lighting and industrial electrical equipment with in-house assembly and testing.")}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {[
                { icon: Linkedin, label: "LinkedIn", href: site.social.linkedin },
                { icon: Facebook, label: "Facebook", href: site.social.facebook },
                { icon: Instagram, label: "Instagram", href: site.social.instagram },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-full ring-1 ring-white/15 text-white/70 transition hover:bg-white/10 hover:text-white"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav className="lg:col-span-2" aria-label={t("Company")}>
            <p className="text-[11px] font-700 uppercase tracking-[0.18em] text-solar">{t("Company")}</p>
            <ul className="mt-4 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-white/65 transition hover:text-white"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="lg:col-span-3" aria-label={t("Product categories")}>
            <p className="text-[11px] font-700 uppercase tracking-[0.18em] text-solar">
              {t("Product Range")}
            </p>
            <ul className="mt-4 space-y-2.5">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/products?category=${category.id}`}
                    className="text-sm text-white/65 transition hover:text-white"
                  >
                    {t(category.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-[11px] font-700 uppercase tracking-[0.18em] text-solar">
              {t("Get in Touch")}
            </p>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={buildTelLink()}
                  className="flex items-start gap-2.5 text-white/70 transition hover:text-white"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-electric" aria-hidden="true" />
                  {site.contact.phonePrimary}
                </a>
              </li>
              <li>
                <a
                  href={buildMailLink()}
                  className="flex items-start gap-2.5 break-all text-white/70 transition hover:text-white"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-electric" aria-hidden="true" />
                  {site.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-white/70">
                <MapPin className="mt-0.5 size-4 shrink-0 text-electric" aria-hidden="true" />
                <span>
                  {site.contact.addressLine1}
                  <br />
                  {site.contact.addressLine2}
                </span>
              </li>
            </ul>
            <a
              href={buildWhatsAppLink(generalInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-white/10 px-4 text-[13px] font-600 text-white ring-1 ring-white/15 transition hover:bg-white/18"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {t("WhatsApp Inquiry")}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. {t("All rights reserved.")}
          </p>
          <p className="max-w-xl sm:text-right">
            {t("Visuals are illustrative. Product specifications are confirmed in writing at quotation.")}
          </p>
        </div>
      </div>
    </footer>
  );
}
