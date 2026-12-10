import { cn } from "@/lib/utils";

const badgeVariants = {
  default: "bg-accent text-primary border-transparent",
  secondary: "bg-secondary/10 text-secondary border-transparent",
  success: "bg-success-bg text-success border-transparent",
  warning: "bg-warning-bg text-warning border-transparent",
  error: "bg-error-bg text-error border-transparent",
  info: "bg-info-bg text-info border-transparent",
  neutral: "bg-background text-text-secondary border-border",
};

export default function Badge({
  className,
  variant = "default",
  children,
  ...props
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[12px] font-medium leading-tight whitespace-nowrap",
        badgeVariants[variant] || badgeVariants.default,
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
