import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AnnouncementBar, FloatingActions } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

export function Layout({ children }: { children: ReactNode }) {
  const t = useT();
  useSmoothScroll();
  const progressRef = useScrollProgress();
  const { pathname } = useLocation();

  useEffect(() => {
    // Announce route changes to assistive technology.
    const region = document.getElementById("route-announcer");
    if (region) {
        region.textContent = `${pathname} ${t("loaded")}`;
    }
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <a
        href="#main"
        className={cn(
          "sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-90",
          "focus:rounded-full focus:bg-navy focus:px-5 focus:py-2.5 focus:text-sm focus:font-600 focus:text-white",
        )}
      >
        {t("Skip to main content")}
      </a>
      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-60 h-0.5 origin-left scale-x-0 bg-linear-to-r from-electric to-solar"
      />
      <AnnouncementBar />
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <BackToTop />
      <FloatingActions />
      <p id="route-announcer" aria-live="polite" className="sr-only" />
    </div>
  );
}
