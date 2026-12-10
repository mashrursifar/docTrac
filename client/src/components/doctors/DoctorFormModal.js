"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle } from "lucide-react";
import { doctorSchema } from "@/lib/validations/schemas";
import { useCreateDoctor, useUpdateDoctor } from "@/hooks/useDoctors";
import { getApiErrorMessage } from "@/lib/utils";
import Dialog from "@/components/ui/Dialog";
import Button from "@/components/ui/Button";
import { TextField } from "@/components/ui/FormField";

export default function DoctorFormModal({ open, onClose, doctor = null }) {
  const isEditing = Boolean(doctor?._id);
  const [serverError, setServerError] = useState(null);

  const createDoctor = useCreateDoctor();
  const updateDoctor = useUpdateDoctor();
  const isSubmitting = createDoctor.isPending || updateDoctor.isPending;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(doctorSchema),
    defaultValues: {
      name: "",
      specialization: "",
      hospital: "",
      phone: "",
      email: "",
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: doctor?.name || "",
        specialization: doctor?.specialization || "",
        hospital: doctor?.hospital || "",
        phone: doctor?.phone || "",
        email: doctor?.email || "",
      });
    }
  }, [open, doctor, reset]);

  const handleClose = () => {
    if (isSubmitting) return;
    setServerError(null);
    onClose();
  };

  const onSubmit = async (values) => {
    setServerError(null);
    try {
      if (isEditing) {
        await updateDoctor.mutateAsync({ id: doctor._id, ...values });
      } else {
        await createDoctor.mutateAsync(values);
      }
      setServerError(null);
      onClose();
    } catch (error) {
      setServerError(getApiErrorMessage(error, "Unable to save doctor record"));
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      title={isEditing ? "Edit Doctor" : "Add New Doctor"}
      description={
        isEditing
          ? "Update physician profile and contact information."
          : "Register a new physician in Doctor Tracker."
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
          id="doctor-name"
          label="Full name"
          required
          placeholder="Dr. Sarah Jenkins"
          error={errors.name?.message}
          registration={register("name")}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            id="doctor-specialization"
            label="Specialization"
            required
            placeholder="Cardiology"
            error={errors.specialization?.message}
            registration={register("specialization")}
          />

          <TextField
            id="doctor-hospital"
            label="Hospital / Clinic"
            required
            placeholder="Central Medical Center"
            error={errors.hospital?.message}
            registration={register("hospital")}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField
            id="doctor-phone"
            label="Phone number"
            type="tel"
            required
            placeholder="+1 555 014 2890"
            error={errors.phone?.message}
            registration={register("phone")}
          />

          <TextField
            id="doctor-email"
            label="Email address"
            type="email"
            required
            placeholder="s.jenkins@hospital.org"
            error={errors.email?.message}
            registration={register("email")}
          />
        </div>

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
            {isEditing ? "Save Changes" : "Add Doctor"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
