"use client";

import { Users } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { Skeleton } from "@/components/shared/LoadingState";

export default function PatientsPerDoctorChart({
  data = [],
  isLoading,
  isError,
  onRetry,
}) {
  const chartData = [...data]
    .sort((a, b) => b.totalPatients - a.totalPatients)
    .slice(0, 6);
  const maxPatients = Math.max(...chartData.map((item) => item.totalPatients), 1);

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle>Patients per Doctor</CardTitle>
        <CardDescription>
          Top 6 doctors by active patient load
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        {isLoading ? (
          <Skeleton className="h-[200px] w-full" />
        ) : isError ? (
          <ErrorState
            message="Failed to load doctor distribution chart."
            onRetry={onRetry}
          />
        ) : chartData.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No patient assignments yet"
            description="Assign patients to doctors to view workload distribution."
            className="h-[200px]"
          />
        ) : (
          <div className="flex h-[200px] flex-col justify-center py-1">
            <ul className="space-y-4" aria-label="Top doctors by patient count">
              {chartData.map((doctor) => {
                const percentage = (doctor.totalPatients / maxPatients) * 100;

                return (
                  <li
                    key={doctor.doctorId}
                    className="grid grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)_2rem] items-center gap-2.5 sm:grid-cols-[minmax(0,7rem)_minmax(0,1fr)_2rem]"
                    title={doctor.specialization
                      ? `${doctor.doctorName} · ${doctor.specialization}`
                      : doctor.doctorName}
                  >
                    <span className="truncate text-[12px] font-medium text-text-secondary">
                      {doctor.doctorName}
                    </span>
                    <span
                      className="h-[9px] overflow-hidden rounded-full bg-[#E9EFEC]"
                      role="progressbar"
                      aria-label={`${doctor.doctorName}: ${doctor.totalPatients} patients`}
                      aria-valuemin={0}
                      aria-valuemax={maxPatients}
                      aria-valuenow={doctor.totalPatients}
                    >
                      <span
                        className="block h-full rounded-full bg-secondary"
                        style={{ width: `${percentage}%` }}
                      />
                    </span>
                    <span className="text-right text-[12px] font-medium tabular-nums text-text-primary">
                      {doctor.totalPatients}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
