import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { Section } from "@/components/layout/Section";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { useCircularCarousel } from "@/hooks/useCircularCarousel";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Group = { label: string; items: string[] };

function GroupCard({ group, index, total }: { group: Group; index: number; total: number }) {
  return (
    <>
      <p className="type-label text-accent">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </p>
      <h3 className="type-label mt-4 text-muted-foreground">{group.label}</h3>
      <ul className="mt-5 space-y-3 lg:flex lg:flex-1 lg:flex-col lg:justify-between lg:space-y-0">
        {group.items.map((item) => (
          <li key={item} className="type-body">
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export function Capabilities() {
  const { t } = useTranslation();
  const groups = t("capabilities.groups", { returnObjects: true }) as Group[];
  const { activeIndex, goTo, offsets, jumped, onKeyDown, swipeHandlers } = useCircularCarousel(
    groups.length,
  );
  const cardRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [mobileHeight, setMobileHeight] = useState<number>();

  // A altura acompanha o card atual, sem forçar o maior card.
  useEffect(() => {
    const card = cardRefs.current[activeIndex];
    if (!card) return;
    const measure = () => setMobileHeight(card.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(card);
    return () => observer.disconnect();
  }, [activeIndex]);

  return (
    <Section id={SECTION_IDS.capabilities}>
      <SectionHeader
        index={t("sections.capabilities.index")}
        label={t("sections.capabilities.label")}
        title={t("sections.capabilities.title")}
        description={t("sections.capabilities.description")}
      />

      {/* Desktop: cards um ao lado do outro */}
      <div className="mt-10 hidden gap-5 lg:grid lg:grid-cols-5">
        {groups.map((group, index) => (
          <div
            key={group.label}
            className="flex h-full flex-col rounded-lg border border-border bg-surface p-6 shadow-sm"
          >
            <GroupCard group={group} index={index} total={groups.length} />
          </div>
        ))}
      </div>

      {/* Mobile: carrossel horizontal, mesmo sistema da Experiência */}
      <div
        role="region"
        aria-roledescription={t("capabilities.carousel.roleDescription")}
        aria-label={t("capabilities.carousel.label")}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="mt-8 flex flex-col gap-4 outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background lg:hidden"
      >
        <div
          {...swipeHandlers}
          className="relative h-72 touch-pan-y overflow-hidden transition-[height] duration-(--dur-slow) ease-(--ease-emphasized) motion-reduce:transition-none"
          style={{ height: mobileHeight }}
        >
          <ol className="absolute inset-0">
            {groups.map((group, index) => {
              const offset = offsets[index] ?? 0;
              const isActive = offset === 0;
              const isNeighbor = Math.abs(offset) === 1;
              return (
                <li
                  key={group.label}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "absolute left-1/2 top-0 w-[78%] max-w-xl rounded-lg border bg-surface p-6 shadow-sm transition-[transform,opacity,border-color] duration-(--dur-slow) ease-(--ease-emphasized) motion-reduce:transition-none",
                    isActive ? "z-10 border-border opacity-100" : "border-border/70 opacity-35",
                    !isActive && !isNeighbor && "pointer-events-none opacity-0",
                    jumped[index] && "transition-none",
                  )}
                  style={{
                    transform: `translateX(calc(-50% + ${offset} * (100% + 1rem))) scale(${isActive ? 1 : 0.985})`,
                  }}
                >
                  <GroupCard group={group} index={index} total={groups.length} />
                  {isNeighbor ? (
                    <button
                      type="button"
                      onClick={() => goTo(index)}
                      aria-label={t("capabilities.carousel.show", { group: group.label })}
                      className="absolute inset-0 z-10 cursor-pointer rounded-lg outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    />
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11 shrink-0 rounded-full bg-background hover:bg-surface hover:text-accent"
            onClick={() => goTo(activeIndex - 1)}
            aria-label={t("capabilities.carousel.previous")}
          >
            <ArrowLeft aria-hidden="true" />
          </Button>

          <div className="flex items-center gap-3">
            <ol aria-hidden="true" className="flex items-center gap-1.5">
              {groups.map((group, index) => (
                <li
                  key={group.label}
                  className={cn(
                    "h-px transition-[width,background-color] duration-(--dur-normal) motion-reduce:transition-none",
                    index === activeIndex ? "w-6 bg-accent" : "w-3 bg-border",
                  )}
                />
              ))}
            </ol>
            <p className="type-label whitespace-nowrap text-muted-foreground" aria-hidden="true">
              {String(activeIndex + 1).padStart(2, "0")} / {String(groups.length).padStart(2, "0")}
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11 shrink-0 rounded-full bg-background hover:bg-surface hover:text-accent"
            onClick={() => goTo(activeIndex + 1)}
            aria-label={t("capabilities.carousel.next")}
          >
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {t("capabilities.carousel.status", {
          current: activeIndex + 1,
          total: groups.length,
          group: groups[activeIndex]?.label,
        })}
      </p>
    </Section>
  );
}
