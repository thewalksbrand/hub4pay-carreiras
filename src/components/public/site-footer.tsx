import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import { Logo } from "@/components/ui/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 lg:px-10 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo />
            <p className="mt-4 text-sm text-ink-muted leading-relaxed">
              A fintech das agências de marketing — pagamentos, splits e
              repasses em uma plataforma só.
            </p>
          </div>
          <FooterCol
            title="Recursos"
            links={[
              { label: "Plataforma", href: "https://hub4pay.io" },
              { label: "Para Agências", href: "https://hub4pay.io/agencias-marketing" },
              { label: "Carreiras", href: "/carreiras" },
            ]}
          />
          <FooterCol
            title="Empresa"
            links={[
              { label: "Sobre", href: "#" },
              { label: "Imprensa", href: "#" },
              { label: "Política de Privacidade", href: "#" },
            ]}
          />
          <FooterCol
            title="Suporte"
            links={[
              { label: "Central de Ajuda", href: "#" },
              { label: "Status", href: "#" },
              { label: "Contato", href: "#" },
            ]}
          />
        </div>
        <div className="mt-12 flex flex-col-reverse items-start gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-ink-subtle">
            © {new Date().getFullYear()} Hub4Pay Tecnologia LTDA. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#"
              aria-label="LinkedIn"
              className="text-ink-muted hover:text-ink"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="text-ink-muted hover:text-ink"
            >
              <Instagram size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-ink">{title}</h4>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            {l.href.startsWith("/") ? (
              <Link
                href={l.href}
                className="text-sm text-ink-muted hover:text-ink"
              >
                {l.label}
              </Link>
            ) : (
              <a
                href={l.href}
                className="text-sm text-ink-muted hover:text-ink"
              >
                {l.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
