"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Mail,
  Phone,
  Pencil,
  Plus,
  Users,
  Trash2,
  Calendar,
} from "lucide-react";
import { useDoctor, useDoctorPatients } from "@/hooks/useDoctors";
import { useDeletePatient } from "@/hooks/usePatients";
import { formatDate, getInitials, getApiErrorMessage } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import DataTable from "@/components/shared/DataTable";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import { CardSkeleton, Skeleton } from "@/components/shared/LoadingState";
import DoctorFormModal from "@/components/doctors/DoctorFormModal";
import PatientFormModal from "@/components/patients/PatientFormModal";

export default function DoctorDetails({ doctorId }) {
  const [editDoctorOpen, setEditDoctorOpen] = useState(false);
  const [patientModalOpen, setPatientModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [deletingPatient, setDeletingPatient] = useState(null);
  const [patientPage, setPatientPage] = useState(1);

  const doctorQuery = useDoctor(doctorId);
  const patientsQuery = useDoctorPatients(doctorId, {
    page: patientPage,
    limit: 10,
  });
  const deletePatient = useDeletePatient();

  const doctor = doctorQuery.data;
  const patients = patientsQuery.data?.data || [];

  const handleConfirmDeletePatient = async () => {
    if (!deletingPatient) return;
    try {
      await deletePatient.mutateAsync(deletingPatient._id);
      if (patients.length === 1 && patientPage > 1) {
        setPatientPage((page) => page - 1);
      }
      setDeletingPatient(null);
    } catch {
      // Handled by hook toast
    }
  };

  if (doctorQuery.isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-40" />
        <CardSkeleton />
        <Skeleton className="h-64 w-full rounded-[12px]" />
      </div>
    );
  }

  if (doctorQuery.isError || !doctor) {
    return (
      <div className="space-y-4">
        <Link
          href="/doctors"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Doctors
        </Link>
        <ErrorState
          title="Doctor not found"
          message={getApiErrorMessage(
            doctorQuery.error,
            "Unable to load this doctor profile."
          )}
          onRetry={() => doctorQuery.refetch()}
        />
      </div>
    );
  }

  const patientColumns = [
    {
      key: "name",
      header: "Patient",
      render: (patient) => (
        <div>
          <p className="font-medium text-text-primary">{patient.name}</p>
          <p className="text-[12px] text-text-secondary">
            {patient.age} yrs · {patient.gender}
          </p>
        </div>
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
        <span className="text-text-secondary tabular-nums">{patient.phone}</span>
      ),
    },
    {
      key: "createdAt",
      header: "Registered",
      render: (patient) => (
        <span className="text-text-secondary tabular-nums">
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
            onClick={() => {
              setEditingPatient(patient);
              setPatientModalOpen(true);
            }}
            aria-label={`Edit ${patient.name}`}
            title="Edit patient"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] text-text-secondary hover:bg-background hover:text-secondary transition-colors cursor-pointer"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setDeletingPatient(patient)}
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
    <div className="space-y-6">
      {/* Back navigation */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/doctors"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Doctors
        </Link>
      </div>

      {/* Doctor profile card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[12px] bg-primary text-[18px] font-semibold text-white">
                {getInitials(doctor.name)}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h1 className="text-[22px] sm:text-[24px] font-semibold tracking-tight text-text-primary">
                    {doctor.name}
                  </h1>
                  <Badge variant="default">{doctor.specialization}</Badge>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-text-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-secondary" aria-hidden="true" />
                    {doctor.hospital}
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Phone className="h-4 w-4 text-secondary" aria-hidden="true" />
                    {doctor.phone}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-4 w-4 text-secondary" aria-hidden="true" />
                    {doctor.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-secondary" aria-hidden="true" />
                    Joined {formatDate(doctor.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditDoctorOpen(true)}
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                Edit Profile
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setEditingPatient(null);
                  setPatientModalOpen(true);
                }}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Patient
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Associated patients */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <h2 className="text-[17px] font-semibold text-text-primary">
              Assigned Patients
            </h2>
            <Badge variant="secondary" className="tabular-nums">
              {patientsQuery.data?.pagination?.totalRecords ?? 0}
            </Badge>
          </div>
        </div>

        <DataTable
          columns={patientColumns}
          data={patients}
          pagination={patientsQuery.data?.pagination}
          onPageChange={setPatientPage}
          isLoading={patientsQuery.isLoading}
          isFetching={patientsQuery.isFetching}
          isError={patientsQuery.isError}
          errorMessage={getApiErrorMessage(
            patientsQuery.error,
            "Failed to load assigned patients"
          )}
          onRetry={() => patientsQuery.refetch()}
          emptyState={
            <EmptyState
              icon={Users}
              title="No patients assigned yet"
              description={`Register a new patient directly under ${doctor.name}.`}
              action={
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setEditingPatient(null);
                    setPatientModalOpen(true);
                  }}
                >
                  <Plus className="h-4 w-4" />
                  Add Patient
                </Button>
              }
            />
          }
        />
      </div>

      {/* Edit Doctor Modal */}
      <DoctorFormModal
        open={editDoctorOpen}
        onClose={() => setEditDoctorOpen(false)}
        doctor={doctor}
      />

      {/* Add / Edit Patient Modal */}
      <PatientFormModal
        open={patientModalOpen}
        onClose={() => {
          setPatientModalOpen(false);
          setEditingPatient(null);
        }}
        patient={editingPatient}
        lockedDoctorId={editingPatient ? null : doctor._id}
        lockedDoctorName={editingPatient ? null : doctor.name}
      />

      {/* Delete Patient Confirmation */}
      <ConfirmDialog
        open={Boolean(deletingPatient)}
        onClose={() => setDeletingPatient(null)}
        onConfirm={handleConfirmDeletePatient}
        loading={deletePatient.isPending}
        title="Delete patient"
        description={
          deletingPatient
            ? `Are you sure you want to remove ${deletingPatient.name} from Doctor Tracker? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Patient"
      />
    </div>
  );
}
