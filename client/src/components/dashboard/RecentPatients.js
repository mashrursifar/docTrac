"use client";

import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import { Skeleton } from "@/components/shared/LoadingState";
import { formatDate } from "@/lib/utils";

export default function RecentPatients({
  patients = [],
  isLoading,
  isError,
  onRetry,
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle>Recent Patient Registrations</CardTitle>
          <CardDescription>
            Latest patients added across all clinics
          </CardDescription>
        </div>

        <Link
          href="/patients"
          className="inline-flex items-center gap-1 text-[13px] font-medium text-secondary hover:text-primary transition-colors whitespace-nowrap"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : isError ? (
          <ErrorState
            message="Could not load recent patients."
            onRetry={onRetry}
          />
        ) : patients.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No patients registered yet"
            description="Newly registered patients will appear here."
          />
        ) : (
          <div className="divide-y divide-border">
            {patients.map((patient) => (
              <div
                key={patient._id}
                className="flex flex-col gap-2 py-3 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <p className="text-[14px] font-medium text-text-primary truncate">
                      {patient.name}
                    </p>
                    <Badge variant="default">{patient.condition}</Badge>
                  </div>
                  <p className="mt-0.5 text-[12.5px] text-text-secondary">
                    {patient.age} yrs · {patient.gender} · Assigned to{" "}
                    <span className="font-medium text-text-primary">
                      {patient.doctor?.name || "Unassigned"}
                    </span>
                  </p>
                </div>

                <div className="text-[12.5px] text-text-secondary tabular-nums shrink-0">
                  {formatDate(patient.createdAt)}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
