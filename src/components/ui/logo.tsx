import { cn } from "@/lib/cn";

export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center",
        variant === "light" && "[&_img]:brightness-0 [&_img]:invert",
        className,
      )}
      aria-label="Hub4Pay"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo.svg"
        alt="Hub4Pay"
        className="h-7 w-auto"
        draggable={false}
      />
    </span>
  );
}
