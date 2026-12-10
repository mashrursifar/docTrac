"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle } from "lucide-react";
import { patientSchema } from "@/lib/validations/schemas";
import { useCreatePatient, useUpdatePatient } from "@/hooks/usePatients";
import { useDoctors } from "@/hooks/useDoctors";
import { useDebounce } from "@/hooks/useDebounce";
import { getApiErrorMessage } from "@/lib/utils";
import Dialog from "@/components/ui/Dialog";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { TextField, SelectField } from "@/components/ui/FormField";

export default function PatientFormModal({
  open,
  onClose,
  patient = null,
  lockedDoctorId = null,
  lockedDoctorName = null,
}) {
  const isEditing = Boolean(patient?._id);
  const [serverError, setServerError] = useState(null);
  const [doctorSearch, setDoctorSearch] = useState("");
  const debouncedDoctorSearch = useDebounce(doctorSearch, 300);

  const createPatient = useCreatePatient();
  const updatePatient = useUpdatePatient();
  const isSubmitting = createPatient.isPending || updatePatient.isPending;

  const doctorsQuery = useDoctors(
    { page: 1, limit: 100, search: debouncedDoctorSearch },
    { enabled: open && !lockedDoctorId }
  );
  const doctorOptions = doctorsQuery.data?.data || [];
  const selectedDoctor =
    patient?.doctor && typeof patient.doctor === "object"
      ? patient.doctor
      : null;
  const selectedDoctorId =
    selectedDoctor?._id || patient?.doctor || "";
  const selectedDoctorIsListed = doctorOptions.some(
    (doctor) => doctor._id === selectedDoctorId
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      name: "",
      age: "",
      gender: "Male",
      phone: "",
      condition: "",
      doctor: lockedDoctorId || "",
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: patient?.name || "",
        age: patient?.age ?? "",
        gender: patient?.gender || "Male",
        phone: patient?.phone || "",
        condition: patient?.condition || "",
        doctor: lockedDoctorId || selectedDoctorId || "",
      });
    }
  }, [open, patient, lockedDoctorId, reset, selectedDoctorId]);

  const handleClose = () => {
    if (isSubmitting) return;
    setServerError(null);
    onClose();
  };

  const onSubmit = async (values) => {
    setServerError(null);
    try {
      if (isEditing) {
        await updatePatient.mutateAsync({ id: patient._id, ...values });
      } else {
        await createPatient.mutateAsync(values);
      }
      setServerError(null);
      onClose();
    } catch (error) {
      setServerError(getApiErrorMessage(error, "Unable to save patient record"));
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      title={isEditing ? "Edit Patient" : "Register New Patient"}
      description={
        isEditing
          ? "Update patient clinical details and doctor assignment."
          : lockedDoctorName
            ? `Register a new patient under ${lockedDoctorName}.`
            : "Add a new patient and assign an attending physician."
      }
    >
      {serverError && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 rounded-[8px] border border-error/25 bg-error-bg px-3.5 py-2.5 text-[13px] text-error"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <TextField
          id="patient-name"
          label="Patient name"
          required
          placeholder="John Doe"
          error={errors.name?.message}
          registration={register("name")}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            id="patient-age"
            label="Age"
            type="number"
            min={0}
            max={150}
            required
            placeholder="42"
            error={errors.age?.message}
            registration={register("age")}
          />

          <SelectField
            id="patient-gender"
            label="Gender"
            required
            error={errors.gender?.message}
            registration={register("gender")}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </SelectField>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            id="patient-phone"
            label="Phone number"
            type="tel"
            required
            placeholder="+1 555 019 4821"
            error={errors.phone?.message}
            registration={register("phone")}
          />

          <TextField
            id="patient-condition"
            label="Medical condition"
            required
            placeholder="Hypertension"
            error={errors.condition?.message}
            registration={register("condition")}
          />
        </div>

        {lockedDoctorId ? (
          <input type="hidden" {...register("doctor")} value={lockedDoctorId} />
        ) : (
          <div className="space-y-2">
            <label
              htmlFor="patient-doctor-search"
              className="text-[13px] font-medium text-text-primary"
            >
              Find a doctor
            </label>
            <Input
              id="patient-doctor-search"
              type="search"
              value={doctorSearch}
              onChange={(event) => setDoctorSearch(event.target.value)}
              placeholder="Search by name, specialty, or hospital"
              aria-label="Search doctors to assign"
            />
            {doctorsQuery.isError ? (
              <p role="alert" className="text-[12px] text-error">
                {getApiErrorMessage(doctorsQuery.error, "Unable to load doctors")}
              </p>
            ) : null}
            <SelectField
              id="patient-doctor"
              label="Assigned doctor"
              required
              error={errors.doctor?.message}
              disabled={doctorsQuery.isLoading || doctorsQuery.isError}
              registration={register("doctor")}
            >
              <option value="">
                {doctorsQuery.isLoading
                  ? "Loading doctors..."
                  : "Select a doctor"}
              </option>
              {selectedDoctor && !selectedDoctorIsListed && (
                <option value={selectedDoctorId}>
                  {selectedDoctor.name} — {selectedDoctor.specialization}
                </option>
              )}
              {doctorOptions.map((doc) => (
                <option key={doc._id} value={doc._id}>
                  {doc.name} — {doc.specialization}
                </option>
              ))}
            </SelectField>
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-2.5 pt-2 border-t border-border">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {isEditing ? "Save Changes" : "Register Patient"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
