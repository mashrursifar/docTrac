"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const Input = forwardRef(function Input(
  { className, error, type = "text", ...props },
  ref
) {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        "flex h-9 w-full rounded-[8px] border bg-surface px-3 py-1.5 text-sm text-text-primary placeholder:text-text-secondary/70 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-secondary/25 focus:border-secondary disabled:cursor-not-allowed disabled:bg-background disabled:opacity-60",
        error ? "border-error focus:ring-error/20 focus:border-error" : "border-border",
        className
      )}
      aria-invalid={error ? "true" : undefined}
      {...props}
    />
  );
});

export default Input;
