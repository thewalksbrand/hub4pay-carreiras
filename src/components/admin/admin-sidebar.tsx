"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  KanbanSquare,
  ListChecks,
  LogOut,
  Settings,
  Users,
  ExternalLink,
} from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/cn";

const items = [
  {
    label: "Vagas",
    href: "/admin/carreiras",
    icon: Briefcase,
    matchExact: false,
  },
  {
    label: "Pipeline",
    href: "/admin/pipeline",
    icon: KanbanSquare,
    matchExact: false,
  },
  {
    label: "Shortlist",
    href: "/admin/shortlist",
    icon: ListChecks,
    matchExact: false,
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:flex w-72 shrink-0 flex-col bg-sidebar text-sidebar-foreground fixed inset-y-0 left-0 z-30">
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
        <Link
          href="/admin/carreiras"
          className="flex items-center gap-2.5"
          aria-label="Hub4Pay RH — início"
        >
          <Logo variant="light" />
          <span className="inline-flex items-center rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white/90">
            RH
          </span>
        </Link>
      </div>

      <nav aria-label="Navegação RH" className="flex-1 px-4 py-6">
        <p className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-wider text-white/40">
          Recrutamento
        </p>
        <ul className="space-y-1">
          {items.map((item) => {
            const active = item.matchExact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-white/70 hover:bg-sidebar-accent hover:text-white",
                  )}
                >
                  <Icon size={18} aria-hidden />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 px-3 pb-3 text-[11px] font-semibold uppercase tracking-wider text-white/40">
          Em breve
        </p>
        <ul className="space-y-1 opacity-40">
          <li className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/70">
            <Users size={18} aria-hidden />
            Pessoas
          </li>
          <li className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/70">
            <Settings size={18} aria-hidden />
            Configurações
          </li>
        </ul>
      </nav>

      <div className="border-t border-white/10 px-4 py-4 space-y-1">
        <Link
          href="/carreiras"
          className="flex items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white/70 hover:bg-sidebar-accent hover:text-white transition-colors"
        >
          <span className="inline-flex items-center gap-3">
            <ExternalLink size={16} aria-hidden />
            Ver site público
          </span>
        </Link>
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-white/70 hover:bg-sidebar-accent hover:text-white transition-colors"
        >
          <LogOut size={16} aria-hidden />
          Sair da plataforma
        </button>
      </div>
    </aside>
  );
}
