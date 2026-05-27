import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ApplicationTag, TagColor } from "@/types";

const tagStyles: Record<TagColor, string> = {
  blue: "bg-sky-50 text-sky-700 border-sky-200",
  violet: "bg-violet-50 text-violet-700 border-violet-200",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  rose: "bg-rose-50 text-rose-700 border-rose-200",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
};

const dotStyles: Record<TagColor, string> = {
  blue: "bg-sky-500",
  violet: "bg-violet-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  slate: "bg-slate-500",
};

export function TagPill({
  tag,
  size = "md",
  onRemove,
  className,
}: {
  tag: ApplicationTag;
  size?: "sm" | "md";
  onRemove?: () => void;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border font-semibold",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs",
        tagStyles[tag.color],
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dotStyles[tag.color])} />
      {tag.label}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="ml-0.5 -mr-1 rounded-full p-0.5 hover:bg-black/5"
          aria-label="Remover tag"
        >
          <X size={10} strokeWidth={2.5} />
        </button>
      )}
    </span>
  );
}

export { tagStyles, dotStyles };
