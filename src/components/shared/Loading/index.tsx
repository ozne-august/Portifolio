import { useTranslation } from "react-i18next";

export function Loading({ label }: { label?: string | undefined }) {
  const { t } = useTranslation();
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center gap-3 py-12 text-secondary-foreground"
    >
      <span className="size-2 animate-pulse rounded-full bg-accent" />
      <span className="type-body-sm">{label ?? t("states.loading")}</span>
    </div>
  );
}
