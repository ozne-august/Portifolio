import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  ArrowRight,
  BriefcaseBusiness,
  FolderOpen,
  House,
  Mail,
  Moon,
  Sun,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { useTheme } from "@/app/providers/ThemeProvider";
import { Button } from "@/components/ui/button";
import { SECTION_IDS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";

const NAV = [
  { key: "home", hash: SECTION_IDS.home, icon: House },
  { key: "work", hash: SECTION_IDS.work, icon: FolderOpen },
  { key: "about", hash: SECTION_IDS.about, icon: UserRound },
  { key: "experience", hash: SECTION_IDS.experience, icon: BriefcaseBusiness },
  { key: "capabilities", hash: SECTION_IDS.capabilities, icon: FolderOpen },
  { key: "contact", hash: SECTION_IDS.contact, icon: Mail },
] as const;

function useActiveSection(isProject: boolean) {
  const [active, setActive] = useState<string>(isProject ? SECTION_IDS.work : SECTION_IDS.home);

  useEffect(() => {
    if (isProject) {
      setActive(SECTION_IDS.work);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.45;
      let current: string = SECTION_IDS.home;
      for (const item of NAV) {
        const section = document.getElementById(item.hash);
        if (section && section.getBoundingClientRect().top <= marker) current = item.hash;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isProject]);

  return active;
}

function ThemeButton() {
  const { t } = useTranslation();
  const { resolved, toggle } = useTheme();
  return (
    <Button
      variant="ghost"
      size="icon"
      className="min-h-11 min-w-11 hover:bg-transparent hover:text-accent"
      onClick={toggle}
      aria-label={t("navigation.theme")}
      aria-pressed={resolved === "dark"}
    >
      {resolved === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}

function BrandName({ className }: { className?: string }) {
  const { t } = useTranslation();
  return (
    <Link
      to="/"
      hash={SECTION_IDS.home}
      className={cn(
        "group relative inline-flex min-h-11 items-center whitespace-nowrap",
        className,
      )}
      aria-label={t("navigation.home")}
    >
      <span className="font-display text-[1.12rem] leading-none tracking-tight transition-colors group-hover:text-accent md:text-[1.3rem]">
        {t("brand.name")}
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-1 left-0 h-0.5 w-full origin-left scale-x-80 bg-accent transition-transform duration-(--dur-normal) group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
      />
    </Link>
  );
}

export function Header() {
  const { t } = useTranslation();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const active = useActiveSection(pathname.startsWith("/projects/"));
  const [hovered, setHovered] = useState<number | null>(null);
  const navigate = useNavigate();
  const goToSection = (hash: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    void navigate({ to: "/", hash });
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-60 flex min-h-16 items-center justify-between px-5 sm:px-8 xl:hidden">
        <BrandName />
        <div className="flex items-center gap-1 rounded-full border border-border bg-background/90 px-1 backdrop-blur">
          <LanguageSwitcher />
          <ThemeButton />
        </div>
      </div>

      <aside className="line-sidebar group fixed bottom-0 left-0 top-0 z-50 hidden w-14 overflow-visible border-r border-transparent transition-[width,background-color,border-color] duration-(--dur-normal) hover:w-52 hover:border-border hover:bg-background focus-within:w-52 focus-within:border-border focus-within:bg-background motion-reduce:transition-none xl:block">
        <div className="flex h-full w-52 flex-col px-5 py-5">
          <BrandName className="self-start" />
          <nav
            aria-label={t("navigation.primary")}
            className="flex flex-1 flex-col justify-center"
            onMouseLeave={() => setHovered(null)}
          >
            <p className="type-label mb-8 flex items-center gap-2 whitespace-nowrap text-muted-foreground">
              {t("navigation.index")}
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 text-accent transition-opacity duration-(--dur-normal) group-hover:opacity-0 group-focus-within:opacity-0 motion-reduce:transition-none"
              />
            </p>
            <ol className="space-y-1">
              {NAV.map((item, index) => {
                const current = active === item.hash;
                const distance = hovered === null ? 99 : Math.abs(hovered - index);
                const shift = distance === 0 ? 10 : distance === 1 ? 5 : 0;
                const lineWidth = distance === 0 ? 40 : distance === 1 ? 30 : current ? 32 : 16;
                return (
                  <li key={item.key}>
                    <a
                      href={`/#${item.hash}`}
                      onClick={goToSection(item.hash)}
                      aria-current={current ? "true" : undefined}
                      onMouseEnter={() => setHovered(index)}
                      onFocus={() => setHovered(index)}
                      onBlur={() => setHovered(null)}
                      aria-label={t(`navigation.${item.key}`)}
                      className={cn(
                        "group/item flex min-h-11 items-center gap-3 py-2 transition-[transform,color] duration-(--dur-normal) motion-reduce:transform-none motion-reduce:transition-none",
                        current ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                      )}
                      style={{ transform: `translateX(${shift}px)` }}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "type-label w-6 shrink-0 transition-opacity duration-(--dur-normal) motion-reduce:transition-none",
                          current
                            ? "text-accent opacity-100"
                            : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-px shrink-0 transition-[width,background-color] duration-(--dur-normal) motion-reduce:transition-none",
                          current
                            ? "bg-accent"
                            : distance <= 1
                              ? "bg-foreground"
                              : "bg-muted-foreground/50",
                        )}
                        style={{ width: lineWidth }}
                      />
                      <span
                        aria-hidden="true"
                        className="type-body-sm whitespace-nowrap font-medium opacity-0 transition-opacity duration-(--dur-normal) group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
                      >
                        {t(`navigation.${item.key}`)}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
            <p className="type-caption mt-10 max-w-32 whitespace-nowrap text-muted-foreground opacity-0 transition-opacity duration-(--dur-normal) group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none">
              {t("brand.role")}
            </p>
          </nav>
          <div className="pointer-events-none flex items-center gap-1 opacity-0 transition-opacity duration-(--dur-normal) group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 motion-reduce:transition-none">
            <LanguageSwitcher />
            <ThemeButton />
          </div>
        </div>
      </aside>

      <nav
        aria-label={t("navigation.primaryMobile")}
        className="fixed inset-x-0 bottom-0 z-60 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] xl:hidden"
      >
        <ol className="mx-auto grid max-w-3xl grid-cols-5">
          {NAV.filter((item) => item.key !== "capabilities").map((item, index) => {
            const Icon = item.icon;
            const current = active === item.hash;
            return (
              <li key={item.key}>
                <a
                  href={`/#${item.hash}`}
                  onClick={goToSection(item.hash)}
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "relative flex min-h-16 flex-col items-center justify-center gap-1 px-1 text-center transition-colors",
                    current ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0 h-0.5 w-8",
                      current ? "bg-accent" : "bg-transparent",
                    )}
                  />
                  <span className="flex items-center gap-1">
                    <span className={cn("type-label text-[9px]", current && "text-accent")}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-medium leading-none">
                    {t(`navigation.${item.key}`)}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
