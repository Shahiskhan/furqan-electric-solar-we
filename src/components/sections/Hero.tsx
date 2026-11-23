import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, MessageCircle, Wheat, Zap, Sun } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { SmartImage } from "@/components/ui/smart-image";
import { usePrefersReducedMotion } from "@/hooks/useInView";
import { buildTelLink, buildWhatsAppLink, generalInquiryMessage } from "@/lib/contact";
import { useT } from "@/i18n";

const highlights = [
  { icon: Sun, label: "Solar Products" },
  { icon: Zap, label: "Electrical Products" },
  { icon: Wheat, label: "Agricultural Machinery" },
];

export function Hero() {
  const t = useT();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-navy-900"
      aria-labelledby="hero-heading"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduced ? undefined : { y: imageY }}
      >
        <SmartImage
          photo="heroSolarFacility"
          alt={t("Illustrative photograph of a large-scale solar energy installation serving an industrial facility")}
          priority
          sizes="100vw"
          wrapperClassName="h-[112%] w-full"
          className="object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(7,28,51,0.94)_0%,rgba(10,39,69,0.86)_42%,rgba(16,59,99,0.5)_72%,rgba(16,59,99,0.32)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 grid-lines opacity-40" />

      <div className="container-page relative pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32">
        <div className="max-w-3xl">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 py-1.5 pr-4 pl-1.5 text-[11.5px] font-600 tracking-wide text-white/85 backdrop-blur-sm"
          >
            <span className="rounded-full bg-solar px-2.5 py-1 text-[10px] font-700 tracking-[0.1em] text-navy uppercase">
              SMC
            </span>
            {t("Electrical & Solar Energy Solutions")}
          </motion.div>

          <motion.h1
            id="hero-heading"
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[2.35rem] font-700 leading-[1.04] text-white sm:text-6xl lg:text-[4.25rem]"
          >
            {t("Complete Solar, Electrical & Industrial Solutions")}{" "}
            <span className="relative whitespace-nowrap text-solar">
              {t("for every project")}
              <svg
                className="absolute -bottom-2 left-0 h-2.5 w-full text-solar/50"
                viewBox="0 0 300 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M2 9c60-7 120-7 180-4s80 3 116-2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-[15.5px] leading-relaxed text-white/75 sm:text-lg"
          >
            {t("Explore our solar and electrical range, industrial equipment, agricultural machinery and technical support. Ask our team to confirm current products and service availability.")}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              to="/products"
              className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-solar px-7 text-[14.5px] font-700 text-navy shadow-[0_18px_40px_-20px_rgba(245,201,40,0.9)] transition hover:bg-white"
            >
              {t("Explore Products")}
              <ArrowRight className="size-4.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/8 px-7 text-[14.5px] font-600 text-white backdrop-blur-sm transition hover:bg-white/16"
            >
              {t("Contact Us")}
            </Link>
            <a
              href={buildTelLink()}
              className="inline-flex h-13 items-center justify-center gap-2 px-2 text-[14px] font-600 text-white/80 transition hover:text-white sm:px-4"
            >
              <Phone className="size-4" aria-hidden="true" />
              {t("Call to inquire")}
            </a>
          </motion.div>

          <motion.ul
            initial={reduced ? false : { opacity: 0 }}
            animate={reduced ? undefined : { opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6"
          >
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2 text-[13px] font-500 text-white/70">
                <Icon className="size-4 text-solar" aria-hidden="true" />
                {t(label)}
              </li>
            ))}
            <li>
              <a
                href={buildWhatsAppLink(generalInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13px] font-600 text-[#5BE58B] transition hover:text-white"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {t("WhatsApp us")}
              </a>
            </li>
          </motion.ul>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-white/0 to-transparent"
      />
    </section>
  );
}
