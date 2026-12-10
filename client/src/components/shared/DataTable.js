"use client";

import { cn } from "@/lib/utils";
import { TableSkeleton } from "@/components/shared/LoadingState";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import Pagination from "@/components/shared/Pagination";

export default function DataTable({
  columns,
  data = [],
  rowKey = "_id",
  isLoading = false,
  isFetching = false,
  isError = false,
  errorMessage,
  onRetry,
  emptyState,
  pagination,
  onPageChange,
  onRowClick,
}) {
  if (isLoading) {
    return <TableSkeleton rows={5} columns={columns.length} />;
  }

  if (isError) {
    return <ErrorState message={errorMessage} onRetry={onRetry} />;
  }

  if (!data || data.length === 0) {
    return emptyState || <EmptyState />;
  }

  return (
    <div className="rounded-[12px] border border-border bg-surface shadow-[0_1px_2px_rgba(21,62,58,0.04)] overflow-hidden">
      <div
        className={cn(
          "w-full overflow-x-auto transition-opacity duration-150",
          isFetching && "opacity-70"
        )}
      >
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-background/70">
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={cn(
                    "px-4 py-3 text-[12px] font-semibold uppercase tracking-wider text-text-secondary whitespace-nowrap",
                    col.headerClassName
                  )}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.map((row) => (
              <tr
                key={row[rowKey]}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(
                  "transition-colors duration-150 hover:bg-background/50",
                  onRowClick && "cursor-pointer"
                )}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={cn(
                      "px-4 py-3.5 text-[13.5px] text-text-primary align-middle",
                      col.cellClassName
                    )}
                  >
                    {col.render ? col.render(row) : row[col.key] ?? "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && onPageChange && (
        <Pagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          totalRecords={pagination.totalRecords}
          limit={pagination.limit}
          onPageChange={onPageChange}
          isFetching={isFetching}
        />
      )}
    </div>
  );
}
