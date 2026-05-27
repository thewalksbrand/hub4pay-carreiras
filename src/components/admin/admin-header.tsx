import Link from "next/link";
import { Bell, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function AdminHeader({
  title,
  description,
  action,
  breadcrumbs,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  className?: string;
}) {
  return (
    <header
      className={cn(
        "sticky top-0 z-20 flex min-h-20 items-center justify-between gap-4 border-b border-border bg-white px-6 lg:px-10 py-4",
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1 text-xs text-slate-500"
          >
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-1">
                {b.href ? (
                  <Link
                    href={b.href}
                    className="hover:text-slate-800 transition-colors"
                  >
                    {b.label}
                  </Link>
                ) : (
                  <span className="text-slate-700">{b.label}</span>
                )}
                {i < breadcrumbs.length - 1 && (
                  <ChevronRight size={12} aria-hidden className="text-slate-400" />
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-800 truncate">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-slate-500 truncate mt-0.5">
            {description}
          </p>
        )}
      </div>
      <div className="flex items-center gap-3 shrink-0">
        {action}
        <button
          type="button"
          className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors"
          aria-label="Notificações"
        >
          <Bell size={16} aria-hidden />
        </button>
        <span className="hidden md:inline-flex items-center rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700">
          Plano Pro
        </span>
      </div>
    </header>
  );
}
