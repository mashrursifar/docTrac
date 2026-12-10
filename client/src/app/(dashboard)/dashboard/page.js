"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Stethoscope, Users, CalendarCheck, Plus } from "lucide-react";
import {
  useDashboardStats,
  usePatientsPerDoctor,
  useRegistrationTrends,
} from "@/hooks/useDashboard";
import { usePatients } from "@/hooks/usePatients";
import StatCard from "@/components/dashboard/StatCard";
import RecentPatients from "@/components/dashboard/RecentPatients";
import DeferredDashboardChart from "@/components/dashboard/DeferredDashboardChart";
import { CardSkeleton, Skeleton } from "@/components/shared/LoadingState";
import ErrorState from "@/components/shared/ErrorState";
import Button from "@/components/ui/Button";

const PatientsPerDoctorChart = dynamic(
  () => import("@/components/dashboard/PatientsPerDoctorChart"),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[360px] w-full rounded-[12px]" />,
  }
);

const RegistrationChart = dynamic(
  () => import("@/components/dashboard/RegistrationChart"),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[360px] w-full rounded-[12px]" />,
  }
);

export default function DashboardPage() {
  const [period, setPeriod] = useState("week");

  const statsQuery = useDashboardStats();
  const perDoctorQuery = usePatientsPerDoctor();
  const registrationsQuery = useRegistrationTrends(period);
  const recentPatientsQuery = usePatients({ page: 1, limit: 5 });

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[24px] sm:text-[26px] font-semibold tracking-tight text-text-primary">
            Clinical Overview
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Real-time metrics across registered physicians and patient care.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link href="/doctors">
            <Button variant="outline" size="sm">
              <Stethoscope className="h-4 w-4" aria-hidden="true" />
              Manage Doctors
            </Button>
          </Link>
          <Link href="/patients">
            <Button variant="primary" size="sm">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Manage Patients
            </Button>
          </Link>
        </div>
      </div>

      {/* Summary stat cards */}
      {statsQuery.isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
      ) : statsQuery.isError ? (
        <ErrorState
          title="Unable to load summary statistics"
          message="Failed to fetch dashboard totals."
          onRetry={() => statsQuery.refetch()}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StatCard
            label="Total Doctors"
            value={statsQuery.data?.totalDoctors ?? 0}
            description="Active physicians registered in the system"
            icon={Stethoscope}
          />
          <StatCard
            label="Total Patients"
            value={statsQuery.data?.totalPatients ?? 0}
            description="Total patient records under clinical care"
            icon={Users}
          />
          <StatCard
            label="Patients This Month"
            value={statsQuery.data?.patientsThisMonth ?? 0}
            description="New patient registrations in the current month"
            icon={CalendarCheck}
          />
        </div>
      )}

      {/* Analytics charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DeferredDashboardChart
          component={PatientsPerDoctorChart}
          data={perDoctorQuery.data}
          isLoading={perDoctorQuery.isLoading}
          isError={perDoctorQuery.isError}
          onRetry={() => perDoctorQuery.refetch()}
        />

        <DeferredDashboardChart
          component={RegistrationChart}
          data={registrationsQuery.data}
          period={period}
          onPeriodChange={setPeriod}
          isLoading={registrationsQuery.isLoading}
          isFetching={registrationsQuery.isFetching}
          isError={registrationsQuery.isError}
          onRetry={() => registrationsQuery.refetch()}
        />
      </div>

      {/* Recent patients */}
      <RecentPatients
        patients={recentPatientsQuery.data?.data || []}
        isLoading={recentPatientsQuery.isLoading}
        isError={recentPatientsQuery.isError}
        onRetry={() => recentPatientsQuery.refetch()}
      />
    </div>
  );
}
