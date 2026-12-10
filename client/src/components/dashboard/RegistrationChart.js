"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { TrendingUp } from "lucide-react";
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
import { cn } from "@/lib/utils";

const PERIODS = [
  { value: "week", label: "Week" },
  { value: "month", label: "Month" },
  { value: "year", label: "Year" },
];

function formatAxisDate(dateStr, period) {
  if (!dateStr) return "";
  if (period === "year") {
    const [year, month] = dateStr.split("-");
    const d = new Date(Number(year), Number(month) - 1, 1);
    if (Number.isNaN(d.getTime())) return dateStr;
    return new Intl.DateTimeFormat("en-US", { month: "short" }).format(d);
  }
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(d);
}

function CustomTooltip({ active, payload, period }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;

  return (
    <div className="rounded-[8px] border border-border bg-surface px-3 py-2 shadow-md text-[13px]">
      <p className="font-medium text-text-secondary">
        {formatAxisDate(item.date, period)} ({item.date})
      </p>
      <p className="mt-0.5 font-semibold text-primary tabular-nums">
        {item.totalPatients}{" "}
        {item.totalPatients === 1 ? "registration" : "registrations"}
      </p>
    </div>
  );
}

export default function RegistrationChart({
  data = [],
  period = "week",
  onPeriodChange,
  isLoading,
  isFetching,
  isError,
  onRetry,
}) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Registration Analytics</CardTitle>
          <CardDescription>
            New patient registrations over the selected timeframe
          </CardDescription>
        </div>

        <div
          role="group"
          aria-label="Registration timeframe"
          className="inline-flex rounded-[8px] border border-border bg-background p-0.5 self-start sm:self-auto"
        >
          {PERIODS.map((p) => {
            const active = period === p.value;
            return (
              <button
                key={p.value}
                type="button"
                onClick={() => onPeriodChange(p.value)}
                aria-pressed={active}
                className={cn(
                  "rounded-[6px] px-3 py-1 text-[12.5px] font-medium transition-colors duration-150 cursor-pointer",
                  active
                    ? "bg-surface text-primary shadow-xs"
                    : "text-text-secondary hover:text-text-primary"
                )}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        {isLoading ? (
          <Skeleton className="h-[280px] w-full" />
        ) : isError ? (
          <ErrorState
            message="Failed to load registration trends."
            onRetry={onRetry}
          />
        ) : data.length === 0 ? (
          <EmptyState
            icon={TrendingUp}
            title="No registrations in this period"
            description="No patient registrations were recorded during the selected timeframe."
            className="h-[280px]"
          />
        ) : (
          <div
            className={cn(
              "h-[280px] w-full transition-opacity duration-150",
              isFetching && "opacity-70"
            )}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{ top: 10, right: 12, left: -12, bottom: 8 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5ECE8"
                />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#687773", fontSize: 12 }}
                  axisLine={{ stroke: "#E5ECE8" }}
                  tickLine={false}
                  tickFormatter={(val) => formatAxisDate(val, period)}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "#687773", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip period={period} />} />
                <Area
                  type="monotone"
                  dataKey="totalPatients"
                  stroke="#153E3A"
                  strokeWidth={2}
                  fill="#DDF3E9"
                  fillOpacity={0.75}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
