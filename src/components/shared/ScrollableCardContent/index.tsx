import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type Props = {
  active: boolean;
  hint: string;
  label: string;
  children: ReactNode;
};

/** Conteúdo de card com altura padrão e rolagem vertical própria no mobile. */
export function ScrollableCardContent({ active, hint, label, children }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const update = () => setCanScroll(el.scrollHeight - el.clientHeight - el.scrollTop > 8);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [active]);

  return (
    <div className="relative h-full min-h-0">
      <div
        ref={scrollRef}
        role="region"
        aria-label={label}
        tabIndex={active ? 0 : -1}
        className={cn(
          "card-scroll h-full touch-pan-y pr-2 outline-none focus-visible:ring-1 focus-visible:ring-ring",
          active ? "overflow-y-auto" : "overflow-hidden",
        )}
      >
        {children}
      </div>
      {active && canScroll ? (
        <span className="type-caption pointer-events-none absolute bottom-0 right-1 inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 text-muted-foreground shadow-sm">
          {hint}
          <ChevronDown aria-hidden="true" className="size-3.5 text-accent" />
        </span>
      ) : null}
    </div>
  );
}
