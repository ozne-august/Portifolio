import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useTheme } from "@/app/providers/ThemeProvider";
import { SECTION_IDS } from "@/lib/constants";
import { LanguageSwitcher } from "./LanguageSwitcher";

const NAV = [
  { key: "work", hash: SECTION_IDS.work },
  { key: "about", hash: SECTION_IDS.about },
  { key: "experience", hash: SECTION_IDS.experience },
  { key: "contact", hash: SECTION_IDS.contact },
] as const;

export function Header() {
  const { t } = useTranslation();
  const { resolved, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-60 border-b border-border bg-background/85 backdrop-blur-md">
      <Container className="flex min-h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="group relative inline-flex items-center"
          onClick={() => setOpen(false)}
        >
          <span className="font-display text-[1.12rem] leading-none tracking-tight text-foreground transition-colors duration-(--dur-fast) group-hover:text-accent md:text-[1.3rem]">
            {t("brand.name")}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-80 bg-accent transition-transform duration-(--dur-normal) group-hover:scale-x-100 group-focus-visible:scale-x-100"
          />
        </Link>

        <nav aria-label={t("navigation.primary")} className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <a
              key={item.key}
              href={`/#${item.hash}`}
              className="type-body-sm text-secondary-foreground transition-colors duration-(--dur-fast) hover:text-foreground"
            >
              {t(`navigation.${item.key}`)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageSwitcher />
          <Button
            variant="ghost"
            size="icon"
            onClick={toggle}
            aria-label={t("navigation.theme")}
            aria-pressed={resolved === "dark"}
          >
            {resolved === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          <Button variant="secondary" size="sm" asChild>
            <a href={`/#${SECTION_IDS.contact}`}>{t("navigation.contact")}</a>
          </Button>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <LanguageSwitcher />
          <Button
            variant="ghost"
            size="icon"
            onClick={toggle}
            aria-label={t("navigation.theme")}
            aria-pressed={resolved === "dark"}
          >
            {resolved === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t("navigation.close") : t("navigation.open")}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </Container>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          id="mobile-menu"
          side="right"
          className="top-16 w-full max-w-sm p-0 md:hidden [&>button]:hidden"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>{t("navigation.open")}</SheetTitle>
            <SheetDescription>{t("navigation.close")}</SheetDescription>
          </SheetHeader>

          <Container className="flex h-full flex-col justify-between py-10">
            <nav aria-label={t("navigation.primaryMobile")} className="flex flex-col">
              {NAV.map((item, i) => (
                <a
                  key={item.key}
                  href={`/#${item.hash}`}
                  onClick={() => setOpen(false)}
                  className="type-h2 border-b border-border py-5"
                  style={{ animation: `rise-in 420ms var(--ease-emphasized) ${i * 50}ms both` }}
                >
                  {t(`navigation.${item.key}`)}
                </a>
              ))}
            </nav>
          </Container>
        </SheetContent>
      </Sheet>
    </header>
  );
}
