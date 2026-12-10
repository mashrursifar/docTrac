"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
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

function CustomTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-[8px] border border-border bg-surface px-3 py-2 shadow-md text-[13px]">
      <p className="font-semibold text-text-primary">{item.doctorName}</p>
      {item.specialization && (
        <p className="text-[12px] text-text-secondary">{item.specialization}</p>
      )}
      <p className="mt-1 font-medium text-secondary tabular-nums">
        {item.totalPatients} {item.totalPatients === 1 ? "patient" : "patients"}
      </p>
    </div>
  );
}

export default function PatientsPerDoctorChart({
  data = [],
  isLoading,
  isError,
  onRetry,
}) {
  const chartData = data.slice(0, 10);

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Patients per Doctor</CardTitle>
        <CardDescription>
          Current patient distribution across active physicians
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        {isLoading ? (
          <Skeleton className="h-[280px] w-full" />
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
            className="h-[280px]"
          />
        ) : (
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 10, right: 12, left: -12, bottom: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5ECE8"
                />
                <XAxis
                  dataKey="doctorName"
                  tick={{ fill: "#687773", fontSize: 12 }}
                  axisLine={{ stroke: "#E5ECE8" }}
                  tickLine={false}
                  interval={0}
                  tickFormatter={(val) =>
                    val.length > 14 ? `${val.slice(0, 13)}…` : val
                  }
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "#687773", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: "#F5F8F6" }}
                />
                <Bar
                  dataKey="totalPatients"
                  fill="#247A68"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={44}
                  isAnimationActive={false}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
