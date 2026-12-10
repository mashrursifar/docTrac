"use client";

import Link from "next/link";
import { Pencil, Trash2, Users } from "lucide-react";
import DataTable from "@/components/shared/DataTable";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/shared/EmptyState";
import Button from "@/components/ui/Button";
import { formatDate, getInitials } from "@/lib/utils";

export default function PatientTable({
  patients = [],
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
      header: "Patient",
      render: (patient) => (
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-[12px] font-semibold text-primary">
            {getInitials(patient.name)}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-text-primary truncate">
              {patient.name}
            </p>
            <p className="text-[12px] text-text-secondary">
              {patient.age} yrs · {patient.gender}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "doctor",
      header: "Assigned Doctor",
      render: (patient) =>
        patient.doctor ? (
          <Link
            href={`/doctors/${patient.doctor._id}`}
            className="group block min-w-0"
          >
            <p className="font-medium text-text-primary group-hover:text-secondary transition-colors truncate">
              {patient.doctor.name}
            </p>
            <p className="text-[12px] text-text-secondary truncate">
              {patient.doctor.specialization}
            </p>
          </Link>
        ) : (
          <span className="text-text-secondary">Unassigned</span>
        ),
    },
    {
      key: "condition",
      header: "Condition",
      render: (patient) => <Badge variant="default">{patient.condition}</Badge>,
    },
    {
      key: "phone",
      header: "Phone",
      render: (patient) => (
        <span className="text-text-secondary tabular-nums whitespace-nowrap">
          {patient.phone}
        </span>
      ),
    },
    {
      key: "createdAt",
      header: "Registered",
      render: (patient) => (
        <span className="text-text-secondary tabular-nums whitespace-nowrap">
          {formatDate(patient.createdAt)}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      headerClassName: "text-right",
      cellClassName: "text-right",
      render: (patient) => (
        <div className="inline-flex items-center justify-end gap-1">
          <button
            type="button"
            onClick={() => onEdit(patient)}
            aria-label={`Edit ${patient.name}`}
            title="Edit patient"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-text-secondary hover:bg-background hover:text-secondary transition-colors cursor-pointer"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(patient)}
            aria-label={`Delete ${patient.name}`}
            title="Delete patient"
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
      data={patients}
      isLoading={isLoading}
      isFetching={isFetching}
      isError={isError}
      errorMessage={errorMessage}
      onRetry={onRetry}
      pagination={pagination}
      onPageChange={onPageChange}
      emptyState={
        <EmptyState
          icon={Users}
          title="No patients found"
          description="Try adjusting your search or filter criteria, or register a new patient."
          action={
            onAddNew && (
              <Button variant="primary" size="sm" onClick={onAddNew}>
                Add Patient
              </Button>
            )
          }
        />
      }
    />
  );
}
