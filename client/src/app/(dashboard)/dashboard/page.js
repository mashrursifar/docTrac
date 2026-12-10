"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Activity, Stethoscope, Users, Plus, UserRoundPlus } from "lucide-react";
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
    loading: () => <Skeleton className="h-[280px] w-full rounded-[12px]" />,
  }
);

const RegistrationChart = dynamic(
  () => import("@/components/dashboard/RegistrationChart"),
  {
    ssr: false,
    loading: () => <Skeleton className="h-[280px] w-full rounded-[12px]" />,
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <CardSkeleton />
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Doctors"
            value={statsQuery.data?.totalDoctors ?? 0}
            description="active doctors"
            icon={Stethoscope}
          />
          <StatCard
            label="Total Patients"
            value={statsQuery.data?.totalPatients ?? 0}
            description="registered patients"
            icon={Users}
          />
          <StatCard
            label="Patients per Doctor"
            value={statsQuery.data?.totalDoctors
              ? (statsQuery.data.totalPatients / statsQuery.data.totalDoctors).toFixed(1)
              : "0.0"}
            description="avg. patient load"
            icon={Activity}
          />
          <StatCard
            label="New Patients This Month"
            value={statsQuery.data?.patientsThisMonth ?? 0}
            description="this month"
            valuePrefix="+"
            icon={UserRoundPlus}
          />
        </div>
      )}

      {/* Analytics charts */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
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

        <DeferredDashboardChart
          component={PatientsPerDoctorChart}
          data={perDoctorQuery.data}
          isLoading={perDoctorQuery.isLoading}
          isError={perDoctorQuery.isError}
          onRetry={() => perDoctorQuery.refetch()}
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
