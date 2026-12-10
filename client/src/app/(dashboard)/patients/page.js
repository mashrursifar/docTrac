"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { usePatients, useDeletePatient } from "@/hooks/usePatients";
import { useDebounce } from "@/hooks/useDebounce";
import { getApiErrorMessage } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import SearchInput from "@/components/shared/SearchInput";
import FilterBar from "@/components/shared/FilterBar";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import PatientTable from "@/components/patients/PatientTable";
import PatientFormModal from "@/components/patients/PatientFormModal";

export default function PatientsPage() {
  const [search, setSearch] = useState("");
  const [condition, setCondition] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [page, setPage] = useState(1);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [deletingPatient, setDeletingPatient] = useState(null);

  const debouncedSearch = useDebounce(search, 350);
  const debouncedCondition = useDebounce(condition, 350);

  const filters = {
    search: debouncedSearch,
    condition: debouncedCondition,
    startDate,
    endDate,
    page,
    limit: 10,
  };

  const patientsQuery = usePatients(filters);
  const deletePatient = useDeletePatient();

  const hasActiveFilters = Boolean(search || condition || startDate || endDate);

  const handleResetFilters = () => {
    setSearch("");
    setCondition("");
    setStartDate("");
    setEndDate("");
    setPage(1);
  };

  const handleOpenAdd = () => {
    setEditingPatient(null);
    setFormModalOpen(true);
  };

  const handleOpenEdit = (patient) => {
    setEditingPatient(patient);
    setFormModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deletingPatient) return;
    try {
      await deletePatient.mutateAsync(deletingPatient._id);
      setDeletingPatient(null);
    } catch {
      // Error toast is handled by useDeletePatient
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[24px] sm:text-[26px] font-semibold tracking-tight text-text-primary">
            Patients
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage patient records, medical conditions, and physician assignments.
          </p>
        </div>

        <Button variant="primary" onClick={handleOpenAdd}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Patient
        </Button>
      </div>

      {/* Filters */}
      <FilterBar
        hasActiveFilters={hasActiveFilters}
        onReset={handleResetFilters}
      >
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[12px] font-medium text-text-secondary mb-1">
            Search
          </label>
          <SearchInput
            value={search}
            onChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            placeholder="Search by name, phone, or condition..."
            ariaLabel="Search patients"
          />
        </div>

        <div className="w-full sm:w-[190px]">
          <label
            htmlFor="patients-condition-filter"
            className="block text-[12px] font-medium text-text-secondary mb-1"
          >
            Condition
          </label>
          <Input
            id="patients-condition-filter"
            type="text"
            value={condition}
            onChange={(e) => {
              setCondition(e.target.value);
              setPage(1);
            }}
            placeholder="Filter by condition..."
          />
        </div>

        <div className="w-full sm:w-auto">
          <label
            htmlFor="patients-start-date"
            className="block text-[12px] font-medium text-text-secondary mb-1"
          >
            Registered from
          </label>
          <Input
            id="patients-start-date"
            type="date"
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value);
              setPage(1);
            }}
            className="w-full sm:w-[155px]"
          />
        </div>

        <div className="w-full sm:w-auto">
          <label
            htmlFor="patients-end-date"
            className="block text-[12px] font-medium text-text-secondary mb-1"
          >
            Registered to
          </label>
          <Input
            id="patients-end-date"
            type="date"
            value={endDate}
            onChange={(e) => {
              setEndDate(e.target.value);
              setPage(1);
            }}
            className="w-full sm:w-[155px]"
          />
        </div>
      </FilterBar>

      {/* Patients table */}
      <PatientTable
        patients={patientsQuery.data?.data || []}
        pagination={patientsQuery.data?.pagination}
        isLoading={patientsQuery.isLoading}
        isFetching={patientsQuery.isFetching}
        isError={patientsQuery.isError}
        errorMessage={getApiErrorMessage(
          patientsQuery.error,
          "Failed to load patients"
        )}
        onRetry={() => patientsQuery.refetch()}
        onPageChange={setPage}
        onEdit={handleOpenEdit}
        onDelete={setDeletingPatient}
        onAddNew={handleOpenAdd}
      />

      {/* Add / Edit modal */}
      <PatientFormModal
        open={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setEditingPatient(null);
        }}
        patient={editingPatient}
      />

      {/* Delete confirmation */}
      <ConfirmDialog
        open={Boolean(deletingPatient)}
        onClose={() => setDeletingPatient(null)}
        onConfirm={handleConfirmDelete}
        loading={deletePatient.isPending}
        title="Delete patient"
        description={
          deletingPatient
            ? `Are you sure you want to delete ${deletingPatient.name}? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Patient"
      />
    </div>
  );
}
