import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, MessageCircle, ArrowRight, Clock } from "lucide-react";
import { site, announcement } from "@/config/site";
import { buildTelLink, buildWhatsAppLink, generalInquiryMessage } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";
import { LanguageSwitcher } from "@/components/navigation/LanguageSwitcher";

export function AnnouncementBar() {
  const t = useT();
  if (!announcement.enabled) return null;

  return (
    <div className="relative z-50 border-b border-hairline bg-white text-navy">
      <div className="container-page flex min-h-12 items-center justify-between gap-2 py-1 text-[11.5px] sm:gap-3 sm:text-xs">
        <LanguageSwitcher compact />
        <p className="hidden min-w-0 flex-1 truncate px-4 text-center text-slate-muted 2xl:block">
          <span className="mr-2 inline-block size-1.5 rounded-full bg-solar align-middle" aria-hidden="true" />
          {t(announcement.text)}
        </p>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 2xl:hidden">
          <a
            href={buildTelLink()}
            aria-label={`${t("Call First Number")} ${site.contact.phonePrimary}`}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-navy/12 px-2.5 text-[11.5px] font-600 text-navy transition hover:border-navy/25 hover:bg-mist sm:px-3"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            <span className="hidden min-[420px]:inline" dir="ltr">{site.contact.phonePrimary}</span>
            <span className="min-[420px]:hidden">{t("Call")}</span>
          </a>
          <Link
            to={announcement.ctaHref}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-navy px-2.5 text-[11.5px] font-600 text-white transition hover:bg-navy-700 sm:px-3"
          >
            <span className="hidden min-[420px]:inline">{t("Get a Quote")}</span>
            <span className="min-[420px]:hidden">{t("Quote")}</span>
            <ArrowRight className="hidden size-3.5 min-[420px]:block" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function FloatingActions() {
  const t = useT();
  const { pathname } = useLocation();

  useEffect(() => {
    // Close nothing here — presence is purely visual; kept for future analytics hooks.
  }, [pathname]);

  return (
    <div
      className={cn(
        "fixed right-4 bottom-4 z-40 flex-col gap-3 sm:right-6 sm:bottom-6",
        "motion-reduce:transition-none",
      )}
    >
      <a
        href={buildWhatsAppLink(generalInquiryMessage())}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("Chat with us on WhatsApp")}
        className="group grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/35 ring-1 ring-black/5 transition hover:scale-105 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 sm:size-14"
      >
        <MessageCircle className="size-6 sm:size-7" aria-hidden="true" />
      </a>
    </div>
  );
}

export function CtaBand({
  title = "Ready to power your next project?",
  description = "Share your requirement and ask us to confirm current product availability, specifications, pricing and service scope.",
}: {
  title?: string;
  description?: string;
}) {
  const t = useT();
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(22,138,197,0.35),transparent_55%),radial-gradient(circle_at_85%_80%,rgba(245,201,40,0.18),transparent_50%)]"
      />
      <div className="container-page relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow text-solar">
              <span className="size-1.5 rounded-full bg-solar" aria-hidden="true" />
              {t("Let's Talk")}
            </span>
            <h2 className="mt-4 text-3xl font-700 leading-[1.1] text-white sm:text-4xl">
              {t(title)}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70 sm:text-base">
              {t(description)}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-white/55">
              <Clock className="size-3.5" aria-hidden="true" />
              {t(site.contact.hours)}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href={buildWhatsAppLink(generalInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 text-sm font-600 text-white transition hover:brightness-95"
            >
              <MessageCircle className="size-4.5" aria-hidden="true" />
              {t("WhatsApp Us")}
            </a>
            <a
              href={buildTelLink()}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border-white/25 bg-white/10 px-7 text-sm font-600 text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <Phone className="size-4.5" aria-hidden="true" />
              {t("Call Now")}
            </a>
            <Link
              to="/contact"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-600 text-navy transition hover:bg-mist"
            >
              {t("Request a Quote")}
              <ArrowRight className="size-4.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
