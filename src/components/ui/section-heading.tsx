import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
  action,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        isCenter && "md:flex-col md:items-center md:text-center",
        className,
      )}
    >
      <Reveal className={cn("max-w-2xl", isCenter && "mx-auto text-center")}>
        {eyebrow && (
          <span className={cn("eyebrow mb-4", tone === "dark" && "text-solar")}>
            <span
              className={cn(
                "inline-block size-1.5 rounded-full bg-current",
                tone === "dark" && "bg-solar",
              )}
              aria-hidden="true"
            />
            {eyebrow}
          </span>
        )}
        <h2
          className={cn(
            "text-[1.75rem] leading-[1.12] font-700 sm:text-4xl lg:text-[2.75rem]",
            tone === "dark" && "text-white",
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-4 text-[15px] leading-relaxed text-slate-muted sm:text-base",
              tone === "dark" && "text-white/70",
            )}
          >
            {description}
          </p>
        )}
      </Reveal>
      {action && <Reveal className="shrink-0">{action}</Reveal>}
    </div>
  );
}
