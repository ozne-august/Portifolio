import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: string;
  description?: string | undefined;
  className?: string | undefined;
};

export function SectionHeader({ index, label, title, description, className }: SectionHeaderProps) {
  return (
    <header className={cn("border-t border-border pt-6", className)}>
      <p className="type-label text-muted-foreground">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true" className="px-2">
          ·
        </span>
        {label}
      </p>
      <h2 className="type-h2 mt-6 max-w-[900px] text-balance">{title}</h2>
      {description ? (
        <p className="type-body-lg mt-5 max-w-[650px] text-secondary-foreground">{description}</p>
      ) : null}
    </header>
  );
}
