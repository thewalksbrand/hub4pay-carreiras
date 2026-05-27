import type { LabelHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export function Label({
  className,
  required,
  children,
  ...rest
}: LabelProps) {
  return (
    <label
      className={cn(
        "block text-sm font-semibold text-slate-700 mb-1.5",
        className,
      )}
      {...rest}
    >
      {children}
      {required && (
        <span className="text-orange-600 text-xs ml-1 font-semibold">
          *
        </span>
      )}
    </label>
  );
}

export function FieldHint({
  children,
  tone = "muted",
  id,
}: {
  children: React.ReactNode;
  tone?: "muted" | "error";
  id?: string;
}) {
  const isError = tone === "error";
  return (
    <p
      id={id}
      role={isError ? "alert" : undefined}
      aria-live={isError ? "polite" : undefined}
      className={cn(
        "mt-1.5 text-xs",
        isError ? "text-red-600 font-medium" : "text-slate-500",
      )}
    >
      {children}
    </p>
  );
}
