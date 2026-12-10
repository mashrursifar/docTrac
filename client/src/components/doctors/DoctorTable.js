"use client";

import Link from "next/link";
import { Eye, Pencil, Trash2, Stethoscope } from "lucide-react";
import DataTable from "@/components/shared/DataTable";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/shared/EmptyState";
import Button from "@/components/ui/Button";
import { getInitials } from "@/lib/utils";

export default function DoctorTable({
  doctors = [],
  pagination,
  isLoading,
  isFetching,
  isError,
  errorMessage,
  onRetry,
  onPageChange,
  onEdit,
  onDelete,
  onAddNew,
}) {
  const columns = [
    {
      key: "name",
      header: "Doctor",
      render: (doc) => (
        <Link
          href={`/doctors/${doc._id}`}
          className="flex items-center gap-3 group"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[12px] font-semibold text-primary">
            {getInitials(doc.name)}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-text-primary group-hover:text-secondary transition-colors truncate">
              {doc.name}
            </p>
          </div>
        </Link>
      ),
    },
    {
      key: "specialization",
      header: "Specialization",
      render: (doc) => <Badge variant="default">{doc.specialization}</Badge>,
    },
    {
      key: "hospital",
      header: "Hospital",
      render: (doc) => (
        <span className="text-text-primary">{doc.hospital}</span>
      ),
    },
    {
      key: "phone",
      header: "Phone",
      render: (doc) => (
        <span className="text-text-secondary tabular-nums whitespace-nowrap">
          {doc.phone}
        </span>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (doc) => (
        <span className="text-text-secondary">{doc.email}</span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      headerClassName: "text-right",
      cellClassName: "text-right",
      render: (doc) => (
        <div className="inline-flex items-center justify-end gap-1">
          <Link
            href={`/doctors/${doc._id}`}
            aria-label={`View ${doc.name}`}
            title="View details"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-text-secondary hover:bg-background hover:text-primary transition-colors"
          >
            <Eye className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => onEdit(doc)}
            aria-label={`Edit ${doc.name}`}
            title="Edit doctor"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-text-secondary hover:bg-background hover:text-secondary transition-colors cursor-pointer"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(doc)}
            aria-label={`Delete ${doc.name}`}
            title="Delete doctor"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-text-secondary hover:bg-error-bg hover:text-error transition-colors cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={doctors}
      isLoading={isLoading}
      isFetching={isFetching}
      isError={isError}
      errorMessage={errorMessage}
      onRetry={onRetry}
      pagination={pagination}
      onPageChange={onPageChange}
      emptyState={
        <EmptyState
          icon={Stethoscope}
          title="No doctors found"
          description="Try adjusting your search or date filters, or add a new physician."
          action={
            onAddNew && (
              <Button variant="primary" size="sm" onClick={onAddNew}>
                Add Doctor
              </Button>
            )
          }
        />
      }
    />
  );
}
