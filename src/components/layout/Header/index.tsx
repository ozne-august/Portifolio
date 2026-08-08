import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <Container className="flex min-h-16 items-center justify-between gap-4">
        <Link to="/" className="type-label text-foreground" onClick={() => setOpen(false)}>
          Enzo Augusto Ferreira
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <a
              key={item.key}
              href={`/#${item.hash}`}
              className="type-body-sm text-secondary-foreground transition-colors duration-[var(--dur-fast)] hover:text-foreground"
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

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-16 bottom-0 z-40 bg-background md:hidden"
        >
          <Container className="flex h-full flex-col justify-between py-10">
            <nav aria-label="Principal (mobile)" className="flex flex-col">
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
            <div className="flex items-center justify-between pt-8">
              <LanguageSwitcher />
              <p className="type-mono text-muted-foreground">{t("brand.role")}</p>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
