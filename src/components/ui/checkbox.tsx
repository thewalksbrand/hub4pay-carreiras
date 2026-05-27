import { forwardRef, type InputHTMLAttributes } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  invalid?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    { label, description, className, invalid, id, ...rest },
    ref,
  ) {
    const inputId = id ?? `cb-${Math.random().toString(36).slice(2, 8)}`;
    return (
      <label
        htmlFor={inputId}
        className={cn(
          "group flex items-start gap-3 cursor-pointer select-none",
          className,
        )}
      >
        <span className="relative mt-0.5 inline-flex h-5 w-5 shrink-0">
          <input
            id={inputId}
            ref={ref}
            type="checkbox"
            className={cn(
              "peer absolute inset-0 h-full w-full appearance-none rounded-md border border-border bg-white transition-colors",
              "checked:border-primary checked:bg-primary",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              invalid && "border-destructive",
            )}
            {...rest}
          />
          <Check
            size={13}
            strokeWidth={3}
            className="pointer-events-none absolute inset-0 m-auto text-white opacity-0 peer-checked:opacity-100"
            aria-hidden
          />
        </span>
        {(label || description) && (
          <span className="text-sm leading-snug text-slate-700">
            {label && <span className="block">{label}</span>}
            {description && (
              <span className="block text-slate-500 text-[13px]">
                {description}
              </span>
            )}
          </span>
        )}
      </label>
    );
  },
);
