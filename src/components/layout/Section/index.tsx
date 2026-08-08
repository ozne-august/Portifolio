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
    <section id={id} className={cn("scroll-mt-24 py-20 md:py-28 lg:py-32", className)} {...props}>
      {bleed ? children : <Container>{children}</Container>}
    </section>
  );
}
