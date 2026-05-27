import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const inputBaseClasses =
  "w-full rounded-xl border border-input bg-white px-4 py-2.5 text-sm text-foreground placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed";

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, invalid, type = "text", "aria-invalid": ariaInvalid, ...rest },
  ref,
) {
  return (
    <input
      ref={ref}
      type={type}
      aria-invalid={ariaInvalid ?? invalid ? true : undefined}
      className={cn(
        inputBaseClasses,
        invalid &&
          "border-destructive focus:ring-destructive/30",
        className,
      )}
      {...rest}
    />
  );
});
