import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/useInView";

/**
 * Scroll progress bar driven by GSAP ScrollTrigger (used as a real enhancement
 * rather than a decorative duplicate of Motion animations).
 */
export function useScrollProgress() {
  const barRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const bar = barRef.current;
    if (!bar) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    const setup = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      const animation = gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
          },
        },
      );

      cleanup = () => {
        animation.scrollTrigger?.kill();
        animation.kill();
      };
    };

    void setup();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [reduced]);

  return barRef;
}
