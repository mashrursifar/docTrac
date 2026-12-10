"use client";

import { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const variantStyles = {
  primary:
    "bg-primary text-white hover:bg-primary-hover shadow-xs border border-transparent",
  secondary:
    "bg-secondary text-white hover:bg-secondary-hover shadow-xs border border-transparent",
  outline:
    "bg-surface text-text-primary border border-border hover:bg-background",
  ghost:
    "bg-transparent text-text-secondary hover:bg-background hover:text-text-primary border border-transparent",
  danger:
    "bg-error text-white hover:bg-[#c54545] shadow-xs border border-transparent",
  accent:
    "bg-accent text-primary hover:bg-[#cbead9] border border-transparent",
};

const sizeStyles = {
  sm: "h-8 px-3 text-[13px] gap-1.5",
  md: "h-9 px-4 text-sm gap-2",
  lg: "h-10 px-5 text-sm gap-2",
  icon: "h-9 w-9 p-0",
};

const Button = forwardRef(function Button(
  {
    className,
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    type = "button",
    children,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center rounded-[8px] font-medium transition-colors duration-150 cursor-pointer select-none whitespace-nowrap disabled:opacity-55 disabled:cursor-not-allowed",
        variantStyles[variant] || variantStyles.primary,
        sizeStyles[size] || sizeStyles.md,
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />}
      {children}
    </button>
  );
});

export default Button;
