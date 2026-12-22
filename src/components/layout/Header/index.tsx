import { Link, useRouterState } from "@tanstack/react-router";
import { BriefcaseBusiness, FolderOpen, House, Mail, Moon, Sun, UserRound } from "lucide-react";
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
    const sections = NAV.map((item) => document.getElementById(item.hash)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.4] },
    );
    sections.forEach((section) => section && observer.observe(section));
    return () => observer.disconnect();
  }, [isProject]);

  return active;
}

export function Header() {
  const { t } = useTranslation();
  const { resolved, toggle } = useTheme();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const active = useActiveSection(pathname.startsWith("/projects/"));
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-60 border-b border-border bg-background">
        <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            hash={SECTION_IDS.home}
            className="group relative inline-flex min-h-11 items-center"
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
          <div className="flex items-center gap-1">
            <LanguageSwitcher />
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
          </div>
        </div>
      </header>

      <aside className="fixed bottom-0 left-0 top-16 z-50 hidden w-52 border-r border-border bg-background xl:block">
        <nav
          aria-label={t("navigation.primary")}
          className="flex h-full flex-col justify-center px-8"
          onMouseLeave={() => setHovered(null)}
        >
          <p className="type-label mb-8 text-muted-foreground">{t("navigation.index")}</p>
          <ol className="space-y-1">
            {NAV.map((item, index) => {
              const current = active === item.hash;
              const distance = hovered === null ? 99 : Math.abs(hovered - index);
              const shift = distance === 0 ? 10 : distance === 1 ? 5 : 0;
              return (
                <li key={item.key}>
                  <a
                    href={`/#${item.hash}`}
                    aria-current={current ? "true" : undefined}
                    onMouseEnter={() => setHovered(index)}
                    onFocus={() => setHovered(index)}
                    onBlur={() => setHovered(null)}
                    className={cn(
                      "group flex min-h-11 items-center gap-3 py-2 transition-[transform,color] duration-(--dur-normal) motion-reduce:transform-none motion-reduce:transition-none",
                      current ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                    style={{ transform: `translateX(${shift}px)` }}
                  >
                    <span className={cn("type-label w-6", current && "text-accent")}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "h-px shrink-0 transition-all duration-(--dur-normal) motion-reduce:transition-none",
                        current
                          ? "w-10 bg-accent"
                          : "w-5 bg-border group-hover:w-8 group-hover:bg-foreground",
                      )}
                    />
                    <span className="type-body-sm font-medium">{t(`navigation.${item.key}`)}</span>
                  </a>
                </li>
              );
            })}
          </ol>
          <p className="type-caption mt-10 max-w-32 text-muted-foreground">{t("brand.role")}</p>
        </nav>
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
