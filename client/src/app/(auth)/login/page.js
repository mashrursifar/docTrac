"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import { loginSchema } from "@/lib/validations/schemas";
import { useLogin, useMe } from "@/hooks/useAuth";
import { getApiErrorMessage } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { FormField } from "@/components/ui/FormField";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { data: currentUser } = useMe();
  const loginMutation = useLogin();

  useEffect(() => {
    if (currentUser) {
      router.replace("/dashboard");
    }
  }, [currentUser, router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values) => {
    loginMutation.mutate(values);
  };

  const serverError = loginMutation.isError
    ? getApiErrorMessage(loginMutation.error, "Invalid email or password")
    : null;

  return (
    <main className="relative grid min-h-dvh overflow-hidden bg-primary lg:grid-cols-2 lg:overflow-visible lg:bg-background">
      <section className="absolute inset-0 z-0 isolate flex min-h-dvh flex-col justify-between overflow-hidden bg-primary px-5 py-4 text-white sm:px-8 lg:relative lg:inset-auto lg:z-auto lg:min-h-dvh lg:items-stretch lg:px-14 lg:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_10%,rgba(36,122,104,0.55),transparent_48%),linear-gradient(145deg,transparent_45%,rgba(9,37,34,0.7))]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-[28%] -z-10 hidden h-80 w-80 rounded-full border border-white/10 sm:h-[28rem] sm:w-[28rem] lg:block">
          <div className="absolute inset-8 rounded-full border border-white/10" />
          <div className="absolute inset-20 rounded-full border border-white/10" />
          <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[24px] border border-white/15 bg-white/10 shadow-2xl backdrop-blur-sm">
            <Activity className="h-9 w-9 text-accent" strokeWidth={1.6} />
          </div>
        </div>

        <div className="relative flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white text-primary shadow-lg shadow-black/10">
            <Activity className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[16px] font-semibold tracking-tight">Doctor Tracker</p>
            <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/60">
              Clinical administration
            </p>
          </div>
        </div>

        <div className="relative mt-10 hidden max-w-[520px] lg:mt-0 lg:block lg:py-16">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A8D9C7]">
            A clearer view of care
          </p>
          <h1 className="max-w-[500px] text-[34px] font-semibold leading-[1.12] tracking-tight sm:text-[42px] lg:text-[50px]">
            Your clinic, in better view.
          </h1>
          <p className="mt-5 max-w-[440px] text-[14px] leading-7 text-white/70 sm:text-[15px]">
            Manage doctors, patient records, and registration activity from one focused workspace.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-2 text-[12px] font-medium text-white/85">
              <Stethoscope className="h-3.5 w-3.5 text-[#A8D9C7]" aria-hidden="true" />
              Doctors
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-2 text-[12px] font-medium text-white/85">
              <Users className="h-3.5 w-3.5 text-[#A8D9C7]" aria-hidden="true" />
              Patients
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-2 text-[12px] font-medium text-white/85">
              <Activity className="h-3.5 w-3.5 text-[#A8D9C7]" aria-hidden="true" />
              Registration trends
            </span>
          </div>
        </div>

        <div className="relative hidden items-center gap-2 text-[12px] text-white/55 lg:flex">
          <ShieldCheck className="h-4 w-4 text-[#A8D9C7]" aria-hidden="true" />
          Secure administrator access
        </div>
      </section>

      <section className="relative z-10 flex min-h-dvh w-full items-center justify-center px-5 py-4 sm:px-8 lg:min-h-dvh lg:px-12 lg:py-8">
        <div className="w-full max-w-[380px]">
          <div className="mb-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.15em] text-accent lg:text-secondary">
              Administrator sign in
            </p>
            <h2 className="mt-2 text-[30px] font-semibold tracking-tight text-white sm:text-[34px] lg:text-text-primary">
              Welcome back
            </h2>
            <p className="mt-2 text-[14px] text-white/75 lg:text-text-secondary">
              Sign in to continue to your dashboard.
            </p>
          </div>

          <div className="mx-auto w-full rounded-[16px] border border-border bg-surface px-6 py-10 shadow-[0_14px_42px_rgba(21,62,58,0.07)] sm:p-8">
          {serverError && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-[10px] border border-error/25 bg-error-bg px-3.5 py-3 text-[13px] text-error"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6 sm:space-y-5">
            <FormField
              label="Email address"
              htmlFor="login-email"
              required
              error={errors.email?.message}
            >
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary/70"
                  aria-hidden="true"
                />
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="admin@clinic.com"
                  className="h-[52px] rounded-[10px] bg-background/40 pl-10 sm:h-12"
                  error={errors.email?.message}
                  aria-describedby={errors.email ? "login-email-error" : undefined}
                  {...register("email")}
                />
              </div>
            </FormField>

            <FormField
              label="Password"
              htmlFor="login-password"
              required
              error={errors.password?.message}
            >
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary/70"
                  aria-hidden="true"
                />
                <Input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="h-[52px] rounded-[10px] bg-background/40 pl-10 pr-11 sm:h-12"
                  error={errors.password?.message}
                  aria-describedby={errors.password ? "login-password-error" : undefined}
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-text-secondary hover:bg-accent hover:text-primary cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </FormField>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loginMutation.isPending}
              disabled={loginMutation.isPending}
              className="mt-2 h-[52px] w-full rounded-[10px] text-[14px] shadow-[0_6px_16px_rgba(21,62,58,0.16)] sm:h-12"
            >
              {loginMutation.isPending ? "Signing in..." : "Sign in"}
              {!loginMutation.isPending && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
            </Button>
          </form>
            <p className="mt-7 flex items-center justify-center gap-2 border-t border-border pt-6 text-center text-[11px] leading-5 text-text-secondary sm:mt-6 sm:pt-5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
              Protected administrator access with a secure session.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
