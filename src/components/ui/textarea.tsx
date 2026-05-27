import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { inputBaseClasses } from "./input";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { className, invalid, rows = 5, "aria-invalid": ariaInvalid, ...rest },
    ref,
  ) {
    return (
      <textarea
        ref={ref}
        rows={rows}
        aria-invalid={ariaInvalid ?? invalid ? true : undefined}
        className={cn(
          inputBaseClasses,
          "min-h-[120px] resize-y leading-relaxed",
          invalid && "border-destructive focus:ring-destructive/30",
          className,
        )}
        {...rest}
      />
    );
  },
);
