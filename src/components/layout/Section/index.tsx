import type { HTMLAttributes, ReactNode } from "react";

import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

type SectionProps = HTMLAttributes<HTMLElement> & {
  id?: string;
  children: ReactNode;
  bleed?: boolean;
};

export function Section({ id, className, children, bleed, ...props }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-14 py-14 md:py-16 lg:scroll-mt-10", className)}
      {...props}
    >
      {bleed ? children : <Container>{children}</Container>}
    </section>
  );
}
