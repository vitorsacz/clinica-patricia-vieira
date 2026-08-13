import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui";
import { faq, whatsappUrl } from "@/lib/content";

export const metadata: Metadata = {
  title: "Perguntas Frequentes",
  description:
    "Tire suas dúvidas sobre convênios, tratamentos e agendamento na Clínica Patrícia Vieira em Atibaia/SP.",
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-16 pt-8 md:px-8">
      <SectionHeading
        eyebrow="FAQ"
        title="Perguntas frequentes"
        note="Ainda com dúvidas? Fale com a gente pelo WhatsApp."
      />

      <div className="border-t border-line">
        {faq.map((item) => (
          <div key={item.question} className="border-b border-line py-6">
            <h3 className="font-display text-[15px] uppercase tracking-[0.01em]">
              {item.question}
            </h3>
            <p className="mt-2 text-sm text-ink-muted">{item.answer}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 font-display text-[12.5px] tracking-[0.03em] text-accent-ink hover:bg-accent-strong"
        >
          Perguntar pelo WhatsApp
        </a>
      </div>
    </div>
  );
}
