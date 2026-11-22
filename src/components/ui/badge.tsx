import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "mist",
  className,
}: {
  children: ReactNode;
  tone?: "mist" | "electric" | "solar" | "navy" | "outline";
  className?: string;
}) {
  const tones: Record<string, string> = {
    mist: "bg-mist text-navy",
    electric: "bg-electric-50 text-electric-600",
    solar: "bg-solar-50 text-[#8a6a06]",
    navy: "bg-navy text-white",
    outline: "border border-navy/15 text-navy",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-600 tracking-wide uppercase",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
