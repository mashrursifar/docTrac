"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useDoctors, useDeleteDoctor } from "@/hooks/useDoctors";
import { useDebounce } from "@/hooks/useDebounce";
import { getApiErrorMessage } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import SearchInput from "@/components/shared/SearchInput";
import FilterBar from "@/components/shared/FilterBar";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import DoctorTable from "@/components/doctors/DoctorTable";
import DoctorFormModal from "@/components/doctors/DoctorFormModal";

export default function DoctorsPage() {
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [page, setPage] = useState(1);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [deletingDoctor, setDeletingDoctor] = useState(null);

  const debouncedSearch = useDebounce(search, 350);

  const filters = {
    search: debouncedSearch,
    startDate,
    endDate,
    page,
    limit: 10,
  };

  const doctorsQuery = useDoctors(filters);
  const deleteDoctor = useDeleteDoctor();

  const hasActiveFilters = Boolean(search || startDate || endDate);

  const handleResetFilters = () => {
    setSearch("");
    setStartDate("");
    setEndDate("");
    setPage(1);
  };

  const handleOpenAdd = () => {
    setEditingDoctor(null);
    setFormModalOpen(true);
  };

  const handleOpenEdit = (doctor) => {
    setEditingDoctor(doctor);
    setFormModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deletingDoctor) return;
    try {
      await deleteDoctor.mutateAsync(deletingDoctor._id);
      setDeletingDoctor(null);
    } catch {
      // Error toast is handled by useDeleteDoctor
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[24px] sm:text-[26px] font-semibold tracking-tight text-text-primary">
            Doctors
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Manage physicians, specializations, and hospital affiliations.
          </p>
        </div>

        <Button variant="primary" onClick={handleOpenAdd}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Doctor
        </Button>
      </div>

      {/* Filters */}
      <FilterBar
        hasActiveFilters={hasActiveFilters}
        onReset={handleResetFilters}
      >
        <div className="flex-1 min-w-[220px]">
          <label className="block text-[12px] font-medium text-text-secondary mb-1">
            Search
          </label>
          <SearchInput
            value={search}
            onChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            placeholder="Search by name, email, hospital, or specialization..."
            ariaLabel="Search doctors"
          />
        </div>

        <div className="w-full sm:w-auto">
          <label
            htmlFor="doctors-start-date"
            className="block text-[12px] font-medium text-text-secondary mb-1"
          >
            Registered from
          </label>
          <Input
            id="doctors-start-date"
            type="date"
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value);
              setPage(1);
            }}
            className="w-full sm:w-[160px]"
          />
        </div>

        <div className="w-full sm:w-auto">
          <label
            htmlFor="doctors-end-date"
            className="block text-[12px] font-medium text-text-secondary mb-1"
          >
            Registered to
          </label>
          <Input
            id="doctors-end-date"
            type="date"
            value={endDate}
            onChange={(e) => {
              setEndDate(e.target.value);
              setPage(1);
            }}
            className="w-full sm:w-[160px]"
          />
        </div>
      </FilterBar>

      {/* Doctors table */}
      <DoctorTable
        doctors={doctorsQuery.data?.data || []}
        pagination={doctorsQuery.data?.pagination}
        isLoading={doctorsQuery.isLoading}
        isFetching={doctorsQuery.isFetching}
        isError={doctorsQuery.isError}
        errorMessage={getApiErrorMessage(
          doctorsQuery.error,
          "Failed to load doctors"
        )}
        onRetry={() => doctorsQuery.refetch()}
        onPageChange={setPage}
        onEdit={handleOpenEdit}
        onDelete={setDeletingDoctor}
        onAddNew={handleOpenAdd}
      />

      {/* Add / Edit modal */}
      <DoctorFormModal
        open={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setEditingDoctor(null);
        }}
        doctor={editingDoctor}
      />

      {/* Delete confirmation */}
      <ConfirmDialog
        open={Boolean(deletingDoctor)}
        onClose={() => setDeletingDoctor(null)}
        onConfirm={handleConfirmDelete}
        loading={deleteDoctor.isPending}
        title="Delete doctor"
        description={
          deletingDoctor
            ? `Are you sure you want to remove ${deletingDoctor.name}? Doctors with assigned patients cannot be deleted until their patients are reassigned or removed.`
            : ""
        }
        confirmLabel="Delete Doctor"
      />
    </div>
  );
}
