import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/Button";

export function ErrorState({ onRetry }: { onRetry?: (() => void) | undefined }) {
  const { t } = useTranslation();
  return (
    <div role="alert" className="border-t border-border py-12">
      <h3 className="type-h3">{t("states.errorTitle")}</h3>
      <p className="type-body mt-3 max-w-[650px] text-secondary-foreground">
        {t("states.errorText")}
      </p>
      {onRetry ? (
        <Button variant="secondary" className="mt-6" onClick={onRetry}>
          {t("states.retry")}
        </Button>
      ) : null}
    </div>
  );
}
