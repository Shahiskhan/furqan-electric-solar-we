import type { ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Logo({ className, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      src="/images/logo.png"
      alt="Furqan Electric and Solar Energy System"
      width={500}
      height={500}
      className={cn("object-contain", className)}
      {...props}
    />
  );
}

export function LogoLockup({ className = "" }: { className?: string }) {
  return <Logo className={cn("size-14 shrink-0 sm:size-16", className)} />;
}
