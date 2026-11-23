import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, ArrowRight, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { navigation, site } from "@/config/site";
import { LogoLockup } from "@/components/brand/Logo";
import { buildTelLink, buildWhatsAppLink, generalInquiryMessage } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

export function Navbar() {
  const translate = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-[background-color,box-shadow,border-color] duration-300",
        scrolled
          ? "border-hairline bg-white/92 shadow-[0_8px_30px_-24px_rgba(16,59,99,0.55)] backdrop-blur-xl"
          : "border-transparent bg-white",
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-3 lg:h-20 2xl:gap-5" aria-label={translate("Main")}>
        <Link to="/" className="shrink-0 rounded-lg" aria-label={`${site.name} — ${translate("Home")}`}>
          <LogoLockup />
        </Link>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {navigation.map((item) => (
            <li key={item.href}>
              <NavLink
                to={item.href}
                end={item.href === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative inline-flex h-9 items-center rounded-full px-2.5 text-[12.5px] font-500 transition-colors 2xl:px-3.5 2xl:text-[13.5px]",
                    isActive
                      ? "text-navy"
                      : "text-slate-muted hover:bg-mist hover:text-navy",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {translate(item.label)}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-electric"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden shrink-0 items-center gap-2.5 2xl:flex">
          <a
            href={buildTelLink()}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-navy/12 px-3.5 text-[13px] font-600 text-navy transition hover:border-navy/25 hover:bg-mist"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span dir="ltr">{site.contact.phonePrimary}</span>
          </a>
          <Link
            to="/contact"
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-navy px-4 text-[13px] font-600 text-white shadow-[0_10px_24px_-16px_rgba(16,59,99,0.9)] transition hover:bg-navy-700"
          >
            {translate("Get a Quote")}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? translate("Close menu") : translate("Open menu")}
          className="grid size-11 place-items-center rounded-full border border-navy/12 text-navy transition hover:bg-mist xl:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-hairline bg-white shadow-xl xl:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-5">
              {navigation.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end={item.href === "/"}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center justify-between rounded-xl px-4 py-3.5 text-[15px] font-600 transition",
                      isActive ? "bg-mist text-navy" : "text-slate-ink hover:bg-mist",
                    )
                  }
                >
                  {translate(item.label)}
                  <ArrowRight className="size-4 text-electric" aria-hidden="true" />
                </NavLink>
              ))}
              <div className="mt-4 grid gap-2.5 border-t border-hairline pt-5 sm:grid-cols-2">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-navy text-sm font-600 text-white"
                >
                  {translate("Get a Quote")}
                </Link>
                <a
                  href={buildWhatsAppLink(generalInquiryMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-600 text-white"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  {translate("WhatsApp")}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
