"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/cn";

const links = [
  { href: "https://hub4pay.io", label: "Plataforma", external: true },
  {
    href: "https://hub4pay.io/agencias-marketing",
    label: "Para Agências",
    external: true,
  },
  { href: "/carreiras", label: "Carreiras", external: false },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isCareers = pathname?.startsWith("/carreiras");

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-5 md:px-8 lg:px-10">
        <Link
          href="/carreiras"
          className="flex items-center gap-2"
          aria-label="Hub4Pay — ir para início"
        >
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {links.map((l) =>
            l.external ? (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-semibold text-slate-700 hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.label}
                href={l.href}
                aria-current={isCareers ? "page" : undefined}
                className={cn(
                  "text-sm font-semibold transition-colors",
                  isCareers
                    ? "text-primary"
                    : "text-slate-700 hover:text-primary",
                )}
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/carreiras"
            className="hidden md:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          >
            Área RH
          </Link>
          <a
            href="https://hub4pay.io"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-blue-700 transition-colors shadow-sm"
          >
            Acessar Hub4Pay
            <ArrowUpRight size={14} aria-hidden />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white text-slate-700 hover:bg-slate-50 md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <>
          <div
            className="fixed inset-0 top-20 z-20 bg-slate-900/40 backdrop-blur-[2px] md:hidden animate-fade-in"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div
            ref={panelRef}
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            className="absolute left-0 right-0 z-30 border-b border-border bg-white shadow-lg md:hidden animate-fade-up"
          >
            <nav
              aria-label="Mobile"
              className="mx-auto flex max-w-[1200px] flex-col gap-1 px-5 py-4"
            >
              {links.map((l) =>
                l.external ? (
                  <a
                    key={l.label}
                    href={l.href}
                    className="flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {l.label}
                  </a>
                ) : (
                  <Link
                    key={l.label}
                    href={l.href}
                    aria-current={isCareers ? "page" : undefined}
                    className={cn(
                      "flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold",
                      isCareers
                        ? "bg-blue-50 text-primary"
                        : "text-slate-700 hover:bg-slate-50",
                    )}
                  >
                    {l.label}
                  </Link>
                ),
              )}
              <div className="my-2 border-t border-border" />
              <Link
                href="/admin/carreiras"
                className="flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Área RH
              </Link>
              <a
                href="https://hub4pay.io"
                className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-blue-700 shadow-sm"
              >
                Acessar Hub4Pay
                <ArrowUpRight size={14} aria-hidden />
              </a>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
