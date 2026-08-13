"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { logos, navItems, site, whatsappUrl } from "@/lib/content";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const transparent = isHome && scrollY <= 60;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        transparent ? "bg-transparent" : "glass border-b border-line"
      }`}
    >
      <div className="mx-auto grid h-20 max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 md:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          onClick={() => setOpen(false)}
        >
          <Image
            src={transparent ? logos.fullWhite : logos.fullBlack}
            alt={site.name}
            width={transparent ? logos.fullWhiteWidth : logos.fullBlackWidth}
            height={transparent ? logos.fullWhiteHeight : logos.fullBlackHeight}
            priority
            className="h-7 w-auto md:h-8"
          />
        </Link>

        <nav className="hidden lg:flex items-center justify-center gap-2">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full border px-4 py-2 font-display text-[12.5px] tracking-[0.03em] transition-colors ${
                  transparent
                    ? active
                      ? "border-white text-white"
                      : "border-white/40 text-white hover:border-white hover:bg-white/10"
                    : active
                      ? "border-accent-strong text-accent-strong"
                      : "border-line text-ink hover:border-accent-strong hover:text-accent-strong"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 rounded-full bg-accent px-5 py-2 font-display text-[12.5px] tracking-[0.03em] text-accent-ink transition-colors hover:bg-accent-strong lg:inline-flex"
          >
            Agendar consulta
          </a>

          <button
            type="button"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              transparent ? "border-white/50 text-white" : "border-line text-ink"
            }`}
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {open ? (
                <path d="M2 2L16 16M16 2L2 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path d="M2 5H16M2 9H16M2 13H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <nav className="lg:hidden border-t border-line bg-bg px-5 py-4 flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-full border border-line px-4 py-2.5 text-center font-display text-[12.5px] tracking-[0.03em] text-ink"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-accent px-4 py-2.5 text-center font-display text-[12.5px] tracking-[0.03em] text-accent-ink"
          >
            Agendar consulta
          </a>
        </nav>
      ) : null}
    </header>
  );
}
