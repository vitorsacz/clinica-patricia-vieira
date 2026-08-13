import Link from "next/link";
import { type ReactNode } from "react";

export function PillLink({
  href,
  children,
  variant = "ghost",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "ghost" | "filled" | "ghost-light";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 font-display text-[12.5px] tracking-[0.03em] transition-colors duration-200";
  const styles =
    variant === "filled"
      ? "bg-accent text-accent-ink hover:bg-accent-strong"
      : variant === "ghost-light"
        ? "border border-white/40 text-white hover:border-white hover:bg-white/10"
        : "border border-line text-ink hover:border-accent-strong hover:text-accent-strong";
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="font-display text-[11px] uppercase tracking-[0.16em] text-accent-strong">
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  note,
}: {
  eyebrow: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-3">
      <div className="flex items-baseline gap-4 flex-wrap">
        <span className="font-display text-xs tracking-[0.14em] text-accent-strong whitespace-nowrap">
          {eyebrow}
        </span>
        <h2 className="font-display text-2xl md:text-3xl uppercase tracking-[0.01em] text-balance">
          {title}
        </h2>
      </div>
      {note ? (
        <p className="max-w-[58ch] text-sm text-ink-muted">{note}</p>
      ) : null}
    </div>
  );
}
