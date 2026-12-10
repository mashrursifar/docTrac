"use client";

import { RotateCcw } from "lucide-react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function FilterBar({
  children,
  hasActiveFilters = false,
  onReset,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-[12px] border border-border bg-surface p-4 lg:flex-row lg:items-end lg:flex-wrap",
        className
      )}
    >
      {children}
      {hasActiveFilters && onReset && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="self-start lg:self-end text-text-secondary"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset filters
        </Button>
      )}
    </div>
  );
}
