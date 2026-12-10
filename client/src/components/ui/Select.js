"use client";

import { forwardRef } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const Select = forwardRef(function Select(
  { className, error, children, ...props },
  ref
) {
  return (
    <div className="relative w-full">
      <select
        ref={ref}
        className={cn(
          "flex h-9 w-full appearance-none rounded-[8px] border bg-surface pl-3 pr-9 py-1.5 text-sm text-text-primary transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-secondary/25 focus:border-secondary disabled:cursor-not-allowed disabled:bg-background disabled:opacity-60",
          error ? "border-error focus:ring-error/20 focus:border-error" : "border-border",
          className
        )}
        aria-invalid={error ? "true" : undefined}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary"
        aria-hidden="true"
      />
    </div>
  );
});

export default Select;
