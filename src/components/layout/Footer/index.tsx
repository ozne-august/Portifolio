import { useTranslation } from "react-i18next";

import { Container } from "@/components/layout/Container";
import { SITE } from "@/lib/constants";
import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="type-caption text-muted-foreground">{t("footer.rights", { year })}</p>
        <p className="type-caption text-muted-foreground">{t("footer.builtWith")}</p>
        <nav aria-label={t("footer.navAria")} className="flex flex-wrap items-center gap-2">
          <WhatsAppLink iconOnly className="size-9 min-h-9 justify-center rounded-md text-muted-foreground hover:bg-transparent" />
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
    </footer>
  );
}
