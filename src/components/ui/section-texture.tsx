import { cn } from "@/lib/utils";

/** Subtle geometric texture used behind dark sections. */
export function SectionTexture({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div className="absolute inset-0 grid-lines opacity-60" />
      <div className="absolute -top-32 -right-24 size-[26rem] rounded-full bg-electric/20 blur-[110px]" />
      <div className="absolute -bottom-40 -left-20 size-[22rem] rounded-full bg-solar/10 blur-[120px]" />
    </div>
  );
}
