import { cn } from "@/lib/cn";

export function PageContainer({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1100px] px-5 md:px-8 lg:px-10",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  highlight,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  highlight?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === "center" && "text-center mx-auto max-w-2xl",
        className,
      )}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-pill border border-line bg-white px-3 py-1 text-xs font-medium text-ink-muted">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold leading-tight text-balance">
        {title}{" "}
        {highlight && <span className="highlight-accent">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-3 text-ink-muted text-[15px] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
