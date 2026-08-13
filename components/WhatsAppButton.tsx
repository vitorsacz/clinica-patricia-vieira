import { whatsappUrl } from "@/lib/content";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-dark fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full px-4 py-3 text-white shadow-lg transition-transform hover:scale-105 md:bottom-8 md:right-8"
      aria-label="Agendar pelo WhatsApp"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.6 6.32A8.86 8.86 0 0 0 3.14 16.87L2 21l4.24-1.11a8.85 8.85 0 0 0 4.24 1.08h.01a8.86 8.86 0 0 0 6.26-15.09zM10.5 19.4h-.01a7.36 7.36 0 0 1-3.75-1.03l-.27-.16-2.79.73.75-2.72-.18-.28a7.38 7.38 0 1 1 13.7-3.92 7.34 7.34 0 0 1-7.45 7.38zm4.04-5.53c-.22-.11-1.31-.65-1.51-.72-.2-.07-.35-.11-.5.11-.15.22-.57.72-.7.87-.13.15-.26.16-.48.05a6.04 6.04 0 0 1-1.78-1.1 6.68 6.68 0 0 1-1.23-1.53c-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.39.11-.13.15-.22.22-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.2-.68-1.65-.18-.43-.36-.37-.5-.38h-.43a.82.82 0 0 0-.59.28 2.5 2.5 0 0 0-.78 1.86c0 1.1.8 2.16.91 2.31.11.15 1.58 2.41 3.83 3.38.54.23.96.37 1.28.48.54.17 1.03.15 1.42.09.43-.06 1.31-.54 1.5-1.05.18-.51.18-.95.13-1.05-.05-.1-.2-.16-.42-.27z" />
      </svg>
      <span className="hidden font-display text-[12.5px] tracking-[0.03em] sm:inline">
        Agendar pelo WhatsApp
      </span>
    </a>
  );
}
