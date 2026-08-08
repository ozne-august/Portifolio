import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] border text-[14px] font-medium transition-[background-color,border-color,color,transform] duration-[var(--dur-normal)] ease-[var(--ease-standard)] disabled:pointer-events-none disabled:opacity-50 hover:-translate-y-px",
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-accent text-accent-contrast hover:bg-[color-mix(in_srgb,var(--accent)_88%,black)]",
        secondary: "border-border bg-surface text-foreground hover:border-foreground/40",
        ghost:
          "border-transparent bg-transparent text-secondary-foreground hover:text-foreground hover:bg-surface",
        link: "min-h-0 border-none bg-transparent p-0 text-foreground underline-offset-4 hover:text-accent hover:translate-y-0",
      },
      size: {
        sm: "px-3 py-2 text-[13px]",
        md: "px-5 py-3",
        lg: "px-6 py-3.5 text-[15px]",
        icon: "size-11 p-0",
      },
    },
    defaultVariants: { variant: "secondary", size: "md" },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
