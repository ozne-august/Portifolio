import { cn } from "@/lib/utils";

export type MetaItem = { label: string; value: string };

export function MetaList({
  items,
  className,
}: {
  items: MetaItem[];
  className?: string | undefined;
}) {
  return (
    <dl className={cn("grid gap-6 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <div key={item.label}>
          <dt className="type-label text-muted-foreground">{item.label}</dt>
          <dd className="type-mono mt-2 text-foreground">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
