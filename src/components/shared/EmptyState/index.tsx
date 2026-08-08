import { useTranslation } from "react-i18next";

export function EmptyState({
  title,
  text,
}: {
  title?: string | undefined;
  text?: string | undefined;
}) {
  const { t } = useTranslation();
  return (
    <div className="border-t border-border py-12">
      <h3 className="type-h3">{title ?? t("states.emptyTitle")}</h3>
      <p className="type-body mt-3 max-w-[650px] text-secondary-foreground">
        {text ?? t("states.emptyText")}
      </p>
    </div>
  );
}
