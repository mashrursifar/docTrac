"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Activity, Eye, EyeOff, Lock, Mail, AlertCircle } from "lucide-react";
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-[420px]">
        {/* Brand mark */}
        <div className="mb-7 flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-primary text-white shadow-sm mb-3.5">
            <Activity className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="text-[24px] font-semibold tracking-tight text-text-primary">
            Doctor Tracker
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Sign in to the clinical administration portal
          </p>
        </div>

        {/* Login card */}
        <div className="rounded-[12px] border border-border bg-surface p-6 sm:p-7 shadow-[0_1px_3px_rgba(21,62,58,0.06)]">
          {serverError && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-[8px] border border-error/25 bg-error-bg px-3.5 py-2.5 text-[13px] text-error"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <FormField
              label="Email address"
              htmlFor="login-email"
              required
              error={errors.email?.message}
            >
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary"
                  aria-hidden="true"
                />
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="admin@clinic.com"
                  className="pl-9"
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
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary"
                  aria-hidden="true"
                />
                <Input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  className="pl-9 pr-10"
                  error={errors.password?.message}
                  aria-describedby={errors.password ? "login-password-error" : undefined}
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-text-secondary hover:text-text-primary cursor-pointer"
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
              className="w-full mt-2"
            >
              {loginMutation.isPending ? "Signing in..." : "Sign in"}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-[12px] text-text-secondary">
          Protected administrative access via HTTP-only session cookies.
        </p>
      </div>
    </div>
  );
}
