import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export default function StatCard({
  label,
  value,
  description,
  icon: Icon,
  iconClassName,
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-text-secondary">
              {label}
            </p>
            <p className="mt-2 text-[28px] font-semibold tracking-tight text-text-primary tabular-nums leading-none">
              {typeof value === "number" ? value.toLocaleString() : value}
            </p>
          </div>

          {Icon && (
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-accent text-primary",
                iconClassName
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
          )}
        </div>

        {description && (
          <p className="mt-3 text-[12px] text-text-secondary">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
