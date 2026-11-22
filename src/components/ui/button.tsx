import { cloneElement, isValidElement, type ButtonHTMLAttributes, type ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] disabled:pointer-events-none disabled:opacity-55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 active:translate-y-px",
  {
    variants: {
      variant: {
        primary:
          "bg-navy text-white shadow-[0_10px_28px_-14px_rgba(16,59,99,0.7)] hover:bg-navy-700 hover:shadow-[0_16px_36px_-16px_rgba(16,59,99,0.8)]",
        accent:
          "bg-solar text-navy shadow-[0_10px_28px_-14px_rgba(245,201,40,0.85)] hover:bg-solar-600",
        electric: "bg-electric text-white hover:bg-electric-600",
        outline:
          "border border-navy/15 bg-white text-navy hover:border-navy/30 hover:bg-mist",
        ghost: "text-navy hover:bg-mist",
        light:
          "bg-white/10 text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm hover:bg-white/18",
        link: "text-electric underline-offset-4 hover:underline rounded-none px-0",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-7 text-[15px]",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
  ButtonVariantProps {
  asChild?: boolean;
}

/** Button with shadcn-style API (variant/size) and optional asChild slot. */
export function Button({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ className?: string }>;
    return cloneElement(child, {
      className: cn(classes, child.props.className),
    });
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export { buttonVariants };
