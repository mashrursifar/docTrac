import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export default function StatCard({
  label,
  value,
  description,
  icon: Icon,
  iconClassName,
  valuePrefix = "",
}) {
  return (
    <Card>
      <CardContent className="flex h-full flex-col justify-between gap-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="min-w-0 text-[12px] font-medium leading-tight text-text-secondary">
            {label}
          </p>
          {Icon && (
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-accent text-primary",
                iconClassName
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="flex min-w-0 items-end justify-between gap-2">
          <p className="shrink-0 text-[34px] font-semibold leading-none tracking-tight text-text-primary tabular-nums">
            {valuePrefix}{typeof value === "number" ? value.toLocaleString() : value}
          </p>
          {description && (
            <p className="max-w-[46%] pb-0.5 text-right text-[10px] leading-tight text-text-secondary">
              {description}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
