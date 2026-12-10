"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  totalRecords = 0,
  limit = 10,
  onPageChange,
  isFetching = false,
}) {
  if (totalRecords === 0 && totalPages <= 1) return null;

  const safeTotalPages = Math.max(1, totalPages);
  const startRecord = totalRecords === 0 ? 0 : (currentPage - 1) * limit + 1;
  const endRecord = Math.min(currentPage * limit, totalRecords);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-border px-4 py-3 bg-surface rounded-b-[12px]">
      <p className="text-[13px] text-text-secondary tabular-nums">
        Showing <span className="font-medium text-text-primary">{startRecord}</span> to{" "}
        <span className="font-medium text-text-primary">{endRecord}</span> of{" "}
        <span className="font-medium text-text-primary">{totalRecords}</span>{" "}
        {totalRecords === 1 ? "record" : "records"}
      </p>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1 || isFetching}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>

        <span className="px-2 text-[13px] font-medium text-text-primary tabular-nums">
          Page {currentPage} of {safeTotalPages}
        </span>

        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= safeTotalPages || isFetching}
          aria-label="Next page"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
