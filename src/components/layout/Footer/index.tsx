import { useTranslation } from "react-i18next";

import { Container } from "@/components/layout/Container";
import { SITE } from "@/lib/constants";
import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-border pb-10 pt-12">
      <Container className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <p className="type-h3 font-(family-name:--font-display) font-normal">{t("brand.name")}</p>
          <p className="type-body-sm mt-2 text-secondary-foreground">{t("brand.role")}</p>
        </div>

        <nav aria-label={t("footer.navAria")} className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            asChild
            aria-label={t("footer.github")}
            className="hover:bg-transparent hover:text-accent"
          >
            <a href={SITE.github} target="_blank" rel="noreferrer">
              <Github />
              <span className="sr-only">{t("footer.github")}</span>
            </a>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            asChild
            aria-label={t("footer.linkedin")}
            className="hover:bg-transparent hover:text-accent"
          >
            <a href={SITE.linkedin} target="_blank" rel="noreferrer">
              <Linkedin />
              <span className="sr-only">{t("footer.linkedin")}</span>
            </a>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            asChild
            aria-label={t("footer.email")}
            className="hover:bg-transparent hover:text-accent"
          >
            <a href={`mailto:${SITE.email}`}>
              <Mail />
              <span className="sr-only">{t("footer.email")}</span>
            </a>
          </Button>
        </nav>
      </Container>
      <Container className="mt-16">
        <p className="font-display whitespace-nowrap text-[clamp(2.35rem,9.5vw,7rem)] leading-[0.9] tracking-tight">
          {t("brand.name")}
        </p>
      </Container>
      <Container className="mt-10 flex flex-col gap-2 border-t border-border pt-6 md:flex-row md:justify-between">
        <p className="type-caption text-muted-foreground">{t("footer.rights", { year })}</p>
        <p className="type-caption text-muted-foreground">{t("footer.builtWith")}</p>
      </Container>
    </footer>
  );
}
