import Image from "next/image";

const variants = {
  ambiente:
    "bg-[radial-gradient(circle_at_75%_20%,rgba(217,166,42,0.28),transparent_55%),linear-gradient(160deg,#ffffff_0%,#ede7dc_100%)]",
  macro:
    "bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.08),transparent_60%),linear-gradient(150deg,#2b2a28,#57534c)]",
  prova:
    "bg-[linear-gradient(100deg,#e8b7a6_48%,#c97f68_52%)]",
  studio:
    "bg-[radial-gradient(circle_at_78%_18%,rgba(217,166,42,0.38),transparent_55%),linear-gradient(150deg,#2b2621_0%,#55483a_55%,#2b2621_100%)]",
} as const;

export default function PhotoPlaceholder({
  variant,
  caption,
  className = "",
  children,
  src,
  alt = "",
  priority = false,
  overlay = false,
  overlayStrength = "default",
}: {
  variant: keyof typeof variants;
  caption?: string;
  className?: string;
  children?: React.ReactNode;
  src?: string;
  alt?: string;
  priority?: boolean;
  overlay?: boolean;
  overlayStrength?: "default" | "strong";
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-sm border border-line ${src ? "" : variants[variant]} ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 1120px"
          className="-z-10 object-cover"
        />
      ) : null}
      {overlay ? (
        <div
          className={`absolute inset-0 -z-10 ${overlayStrength === "strong" ? "photo-scrim-strong" : "photo-scrim"}`}
        />
      ) : null}
      {children}
      {caption ? (
        <span className="glass-dark absolute bottom-3 left-3 rounded-full px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.08em] text-white">
          {caption}
        </span>
      ) : null}
    </div>
  );
}
