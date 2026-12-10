"use client";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { cn } from "@/lib/utils";

export function FormField({
  label,
  htmlFor,
  required = false,
  error,
  hint,
  className,
  children,
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="text-[13px] font-medium text-text-primary flex items-center gap-1"
        >
          <span>{label}</span>
          {required && (
            <span className="text-error" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {hint && !error && (
        <p className="text-[12px] text-text-secondary">{hint}</p>
      )}
      {error && (
        <p id={htmlFor ? `${htmlFor}-error` : undefined} role="alert" className="text-[12px] text-error font-medium">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextField({
  id,
  label,
  required,
  error,
  hint,
  type = "text",
  registration,
  ...props
}) {
  return (
    <FormField
      label={label}
      htmlFor={id}
      required={required}
      error={error}
      hint={hint}
    >
      <Input
        id={id}
        type={type}
        error={error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...registration}
        {...props}
      />
    </FormField>
  );
}

export function SelectField({
  id,
  label,
  required,
  error,
  hint,
  registration,
  children,
  ...props
}) {
  return (
    <FormField
      label={label}
      htmlFor={id}
      required={required}
      error={error}
      hint={hint}
    >
      <Select
        id={id}
        error={error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...registration}
        {...props}
      >
        {children}
      </Select>
    </FormField>
  );
}
