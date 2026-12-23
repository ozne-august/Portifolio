import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { useTranslation } from "react-i18next";

import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ExperienceItem } from "../types";

export function Experience() {
  const { t } = useTranslation();
  const items = t("experience.items", { returnObjects: true }) as ExperienceItem[];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVertical, setIsVertical] = useState(true);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const cardRefs = useRef<Array<HTMLLIElement | null>>([]); const previousOffsetsRef = useRef<number[]>([]);
  const [mobileHeight, setMobileHeight] = useState<number>();
  const activeItem = items[activeIndex];

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsVertical(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  // No mobile a altura acompanha o card atual, sem forçar o maior card.
  useEffect(() => {
    if (isVertical) return;
    const card = cardRefs.current[activeIndex];
    if (!card) return;
    const measure = () => setMobileHeight(card.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(card);
    return () => observer.disconnect();
  }, [activeIndex, isVertical]);

  const goTo = (index: number) => {
    setActiveIndex(((index % items.length) + items.length) % items.length);
  };

  const offsets = items.map((_, index) => { const rawOffset = index - activeIndex; return rawOffset > items.length / 2 ? rawOffset - items.length : rawOffset < -items.length / 2 ? rawOffset + items.length : rawOffset; }); const previousOffsets = previousOffsetsRef.current; useEffect(() => { previousOffsetsRef.current = offsets; }); const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      goTo(activeIndex + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(items.length - 1);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (isVertical || event.pointerType === "mouse") return;
    touchStart.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (isVertical || !touchStart.current) return;
    const deltaX = event.clientX - touchStart.current.x;
    const deltaY = event.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    goTo(activeIndex + (deltaX < 0 ? 1 : -1));
  };

  const PreviousIcon = isVertical ? ArrowUp : ArrowLeft;
  const NextIcon = isVertical ? ArrowDown : ArrowRight;

  return (
    <Section id={SECTION_IDS.experience} className="bg-background text-foreground">
      <Reveal>
        <SectionHeader
          index={t("sections.experience.index")}
          label={t("sections.experience.label")}
          title={t("sections.experience.title")}
        />
      </Reveal>

      <div
        role="region"
        aria-roledescription={t("experience.carousel.roleDescription")}
        aria-label={t("experience.carousel.label")}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="mt-8 flex flex-col gap-4 outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background lg:grid lg:grid-cols-[minmax(0,1fr)_3.5rem] lg:items-center lg:gap-5"
      >
        <div
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            touchStart.current = null;
          }}
          className={cn(
            "relative overflow-hidden touch-pan-y transition-[height] duration-(--dur-slow) ease-(--ease-emphasized) motion-reduce:transition-none",
            isVertical
              ? "h-[calc(var(--experience-card-height)*1.52)] [--experience-card-height:16.5rem]"
              : "h-[22rem]",
          )}
          style={isVertical ? undefined : { height: mobileHeight }}
        >
          <ol className="absolute inset-0">
            {items.map((item, index) => {
              const offset = offsets[index]; const jumped = previousOffsets[index] !== undefined && Math.abs(offset - previousOffsets[index]) > 1;
              const isActive = offset === 0;
              const isNeighbor = Math.abs(offset) === 1;
              const transform = isVertical
                ? `translateY(calc(-50% + ${offset} * (var(--experience-card-height) + 1rem))) scale(${isActive ? 1 : 0.985})`
                : `translateX(calc(-50% + ${offset} * (100% + 1rem))) scale(${isActive ? 1 : 0.985})`;

              return (
                <li
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "absolute rounded-lg border bg-surface p-6 shadow-sm transition-[transform,opacity,border-color] duration-(--dur-slow) ease-(--ease-emphasized) motion-reduce:transition-none lg:p-8",
                    isVertical
                      ? "inset-x-0 top-1/2 h-[var(--experience-card-height)]"
                      : "left-1/2 top-0 w-[78%] max-w-xl",
                    isActive ? "z-10 border-border opacity-100" : "border-border/70 opacity-35",
                    !isActive && !isNeighbor && "pointer-events-none opacity-0", jumped && "transition-none",
                  )}
                  style={{ transform }}
                >
                  <article className="grid gap-4 lg:h-full lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-3">
                      <p className="type-label text-accent">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(items.length).padStart(2, "0")}
                      </p>
                      <p className="type-mono mt-3 text-muted-foreground">{item.period}</p>
                    </div>
                    <div className="lg:col-span-4">
                      <h3 className="type-h3">{item.organization}</h3>
                      <p className="type-body-sm mt-1 text-accent">{item.role}</p>
                    </div>
                    <div className="lg:col-span-5">
                      <p className="type-body text-secondary-foreground">{item.description}</p>
                      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="type-caption text-muted-foreground">
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>

                  {isNeighbor ? (
                    <button
                      type="button"
                      onClick={() => goTo(index)}
                      aria-label={t("experience.carousel.show", {
                        organization: item.organization,
                      })}
                      className="absolute inset-0 z-10 cursor-pointer rounded-lg outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    />
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="flex items-center justify-between gap-3 lg:flex-col lg:justify-center">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11 shrink-0 rounded-full bg-background hover:bg-surface hover:text-accent"
            onClick={() => goTo(activeIndex - 1)}
             
            aria-label={t("experience.carousel.previous")}
          >
            <PreviousIcon aria-hidden="true" />
          </Button>

          <div className="flex items-center gap-3 lg:flex-col">
            <ol aria-hidden="true" className="flex items-center gap-2 lg:flex-col lg:py-1">
              {items.map((item, index) => (
                <li
                  key={item.id}
                  className={cn(
                    "transition-[width,height,background-color] duration-(--dur-normal) motion-reduce:transition-none",
                    isVertical ? "w-px" : "h-px",
                    index === activeIndex
                      ? isVertical
                        ? "h-8 bg-accent"
                        : "w-8 bg-accent"
                      : isVertical
                        ? "h-4 bg-border"
                        : "w-4 bg-border",
                  )}
                />
              ))}
            </ol>
            <p className="type-label whitespace-nowrap text-muted-foreground" aria-hidden="true">
              {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-11 shrink-0 rounded-full bg-background hover:bg-surface hover:text-accent"
            onClick={() => goTo(activeIndex + 1)}
             
            aria-label={t("experience.carousel.next")}
          >
            <NextIcon aria-hidden="true" />
          </Button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {t("experience.carousel.status", {
          current: activeIndex + 1,
          total: items.length,
          organization: activeItem?.organization,
        })}
      </p>
    </Section>
  );
}
