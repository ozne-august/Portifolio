import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";

/**
 * Fixed brand signature — top-left corner.
 *
 * A persistent editorial identity, rendered outside the document flow
 * (position: fixed) so it never pushes or overlaps the layout. Aligned with
 * the main content container via the same horizontal paddings (px-4/6/8) and
 * honors mobile safe areas. The 44px hit area keeps the tap target
 * accessible without any visible container.
 */
export function Brand() {
  const { t } = useTranslation();

  return (
    <Link
      to="/"
      aria-label={`${t("brand.name")} — ${t("brand.role")}`}
      className="group fixed left-4 top-[calc(env(safe-area-inset-top)+0.75rem)] z-60 flex h-11 items-center gap-2.5 sm:left-6 md:top-5 md:gap-3 lg:left-8 lg:top-6"
    >
      <span className="font-display text-lg leading-none tracking-tight text-foreground transition-colors duration-(--dur-fast) group-hover:text-accent md:text-xl">
        {t("brand.name")}
      </span>
      <span
        className="size-1.5 rounded-full bg-accent transition-transform duration-(--dur-normal) group-hover:scale-150 md:size-2"
        aria-hidden="true"
      />
    </Link>
  );
}
