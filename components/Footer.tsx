import Image from "next/image";
import Link from "next/link";
import { logos, navItems, site, whatsappUrl } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg-alt">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <Image
              src={logos.iconBlack}
              alt={site.name}
              width={1260}
              height={960}
              className="h-9 w-auto"
            />
            <p className="font-display text-sm uppercase tracking-[0.02em]">
              {site.name}
            </p>
            <p className="max-w-[32ch] text-sm text-ink-muted">
              {site.tagline}. Odontologia Estética e cuidado completo em{" "}
              {site.city}.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-display text-[11px] uppercase tracking-[0.1em] text-ink-muted">
              Navegação
            </span>
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink hover:text-accent-strong"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-display text-[11px] uppercase tracking-[0.1em] text-ink-muted">
              Contato
            </span>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink hover:text-accent-strong"
            >
              WhatsApp
            </a>
            <a
              href={`https://instagram.com/${site.instagramClinic}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink hover:text-accent-strong"
            >
              @{site.instagramClinic}
            </a>
            <a
              href={`https://instagram.com/${site.instagramPatricia}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink hover:text-accent-strong"
            >
              @{site.instagramPatricia}
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-1.5 border-t border-line pt-6 text-center text-xs text-ink-muted">
          <span>
            © {new Date().getFullYear()} {site.name}. Todos os direitos
            reservados.
          </span>
          <span>
            Desenvolvido por Vitor Santos ·{" "}
            <a
              href="https://vitorsantos.dev.br"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-strong"
            >
              vitorsantos.dev.br
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
