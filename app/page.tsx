import Image from "next/image";
import PhotoPlaceholder from "@/components/PhotoPlaceholder";
import SpecialtyList from "@/components/SpecialtyList";
import { PillLink, SectionHeading } from "@/components/ui";
import { assetExists } from "@/lib/assets";
import {
  address,
  facadePhoto,
  founder,
  fullAddress,
  googleReviews,
  mapsEmbedUrl,
  mapsReviewUrl,
  resultCases,
  site,
  specialties,
  teamPhoto,
  technologies,
  whatsappUrl,
} from "@/lib/content";

function ReviewCard({
  review,
  ariaHidden,
}: {
  review: { name: string; quote: string };
  ariaHidden?: boolean;
}) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex w-[300px] shrink-0 flex-col gap-4 border border-line bg-bg-alt p-6"
    >
      <div className="flex gap-0.5 text-accent" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z" />
          </svg>
        ))}
      </div>
      <p className="font-accent italic text-[15px] leading-snug text-ink">
        &ldquo;{review.quote}&rdquo;
      </p>
      <span className="mt-auto font-display text-[11px] uppercase tracking-[0.06em] text-ink-muted">
        {review.name} · Google
      </span>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero — full-bleed, header floats transparently on top */}
      <section className="relative -mt-20 flex min-h-[calc(100vh+5rem)] w-full items-center justify-center overflow-hidden">
        <Image
          src="/images/clinica/recepcao-2.jpg"
          alt="Recepção da Clínica Patrícia Vieira, com balcão de mármore e letreiro luminoso"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%]"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative z-10 flex max-w-3xl flex-col items-center gap-5 px-6 text-center text-white">
          <span className="font-display text-[11px] uppercase tracking-[0.18em] text-white/80">
            Odontologia estética · {site.city}
          </span>
          <h1 className="font-display text-3xl uppercase leading-tight tracking-[0.01em] text-balance md:text-5xl">
            Realçando sorrisos com naturalidade e delicadeza
          </h1>
          <span className="font-accent italic text-xl md:text-2xl">
            {site.tagline}.
          </span>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center rounded-full bg-accent px-7 py-3 font-display text-[13px] tracking-[0.03em] text-accent-ink hover:bg-accent-strong"
          >
            Entrar em contato conosco
          </a>
        </div>
      </section>

      {/* A Clínica */}
      <section id="clinica" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8">
        <SectionHeading
          eyebrow="01 — A clínica"
          title="Um espaço pensado nos mínimos detalhes"
          note={`${site.tagline} — ambiente clínico com acabamento de estúdio fotográfico, em ${site.city}.`}
        />

        <div className="grid gap-3 sm:grid-cols-3">
          <PhotoPlaceholder
            variant="ambiente"
            src="/images/clinica/recepcao-1.jpg"
            alt="Espaço da recepção da Clínica Patrícia Vieira"
            caption="Recepção"
            className="aspect-[4/5]"
          />
          <PhotoPlaceholder
            variant="ambiente"
            src="/images/clinica/consultorio-3.jpg"
            alt="Consultório odontológico com cadeira e bancada de mármore"
            caption="Consultório"
            className="aspect-[4/5]"
          />
          <PhotoPlaceholder
            variant="ambiente"
            src="/images/clinica/consultorio-2.jpg"
            alt="Sala de atendimento com vista da cidade de Atibaia"
            caption="Sala de atendimento"
            className="aspect-[4/5]"
          />
        </div>

        <div className="mt-12 border border-line bg-bg-alt px-6 py-10 md:px-12 md:py-12">
          <h3 className="font-accent text-xl italic text-ink md:text-2xl">
            Nossa história
          </h3>
          <p className="mt-4 max-w-[70ch] text-sm leading-relaxed text-ink-muted">
            A Clínica Patrícia Vieira nasceu do compromisso da Dra. Patricia
            Vieira com uma odontologia estética que respeita a naturalidade de
            cada sorriso. Hoje reúne uma equipe multiprofissional em{" "}
            {site.city}, oferecendo desde clínica geral até procedimentos
            estéticos avançados.
          </p>
          <p className="mt-2 text-xs text-ink-muted/80">
            Texto definitivo sobre a história e fundação a confirmar com a
            clínica.
          </p>
        </div>
      </section>

      {/* Tecnologia & Espaço */}
      <section id="tecnologia" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8">
        <SectionHeading
          eyebrow="02 — Tecnologia"
          title="Equipamentos e espaço"
          note="Tecnologia de ponta aliada a um ambiente pensado para o seu conforto do início ao fim do tratamento."
        />
        <div className="grid gap-3 sm:grid-cols-3">
          {technologies.map((item) => (
            <PhotoPlaceholder
              key={item.src}
              variant="macro"
              src={assetExists(item.src) ? item.src : undefined}
              alt={item.alt}
              caption={item.caption}
              className="aspect-[4/5]"
            />
          ))}
        </div>
      </section>

      {/* Especialidades */}
      <section id="especialidades" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8">
        <SectionHeading
          eyebrow="03 — Especialidades"
          title="Cuidado completo, em cinco frentes"
          note="Da estética à função — passe o cursor para conhecer cada especialidade."
        />
        <SpecialtyList specialties={specialties} />
      </section>

      {/* Equipe */}
      <section id="equipe" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8">
        <SectionHeading
          eyebrow="04 — Equipe"
          title="Quem cuida do seu sorriso"
          note="Uma clínica multiprofissional fundada pela Dra. Patricia Vieira, em Atibaia."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col border border-line">
            <PhotoPlaceholder
              variant="ambiente"
              src={assetExists(founder.photo) ? founder.photo : undefined}
              alt={founder.name}
              caption={assetExists(founder.photo) ? undefined : "Dra. Patricia"}
              className="aspect-[3/4]"
            />
            <div className="flex flex-col gap-1.5 p-6">
              <span className="font-accent italic text-base text-ink">
                {founder.role}
              </span>
              <h3 className="font-display text-lg uppercase tracking-[0.01em]">
                {founder.name}
              </h3>
              <p className="text-sm text-ink-muted">{founder.specialty}</p>
              <span className="mt-1 font-display text-[11px] uppercase tracking-[0.06em] text-accent-strong">
                {founder.cro}
              </span>
            </div>
          </div>

          <div className="flex flex-col border border-line">
            <PhotoPlaceholder
              variant="ambiente"
              src={assetExists(teamPhoto.src) ? teamPhoto.src : undefined}
              alt={teamPhoto.alt}
              caption={assetExists(teamPhoto.src) ? undefined : "Equipe"}
              className="aspect-[3/4]"
            />
            <div className="flex flex-col gap-1.5 p-6">
              <span className="font-display text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                Nossa equipe
              </span>
              <p className="text-sm text-ink-muted">
                Profissionais dedicados a cuidar do seu sorriso com atenção e
                técnica, em cada etapa do tratamento.
              </p>
            </div>
          </div>
        </div>
        {assetExists(founder.photo) && assetExists(teamPhoto.src) ? null : (
          <p className="mt-8 max-w-[60ch] text-xs text-ink-muted">
            Foto da Dra. Patricia e foto da equipe a confirmar com a clínica.
          </p>
        )}
      </section>

      {/* Resultados */}
      <section id="resultados" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 md:px-8">
        <SectionHeading
          eyebrow="05 — Resultados"
          title="Resultados dos pacientes"
          note="Casos reais tratados na clínica, com autorização de uso de imagem de cada paciente."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {resultCases
            .filter((item) => assetExists(item.src))
            .map((item) => (
              <PhotoPlaceholder
                key={item.slug}
                variant="prova"
                src={item.src}
                alt={item.alt}
                caption={item.caption}
                className="aspect-square"
              />
            ))}
        </div>
      </section>

      {/* Avaliações — marquee */}
      <section id="avaliacoes" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="06 — Avaliações"
            title="O que dizem no Google"
            note="4,5 ★ · 17 avaliações no Google — depoimentos reais de pacientes, direto do nosso perfil no Google Maps."
          />
        </div>

        <div className="overflow-hidden py-2">
          <div className="marquee-track flex w-max gap-4 px-5 md:px-8">
            {googleReviews.map((review) => (
              <ReviewCard key={review.name} review={review} />
            ))}
            {googleReviews.map((review) => (
              <ReviewCard key={`${review.name}-dup`} review={review} ariaHidden />
            ))}
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-6xl justify-center px-5 md:px-8">
          <a
            href={mapsReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 font-display text-[12.5px] tracking-[0.03em] text-accent-ink hover:bg-accent-strong"
          >
            Ver avaliações no Google
          </a>
        </div>
      </section>

      {/* CTA final */}
      <section className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
        <PhotoPlaceholder
          variant="ambiente"
          src="/images/clinica/consultorio-1.jpg"
          alt="Sala de espera interna da Clínica Patrícia Vieira"
          overlay
          overlayStrength="strong"
          className="flex min-h-[260px] flex-col items-start justify-center gap-4 p-8 md:p-12"
        >
          <span className="font-display text-[11px] uppercase tracking-[0.14em] text-accent">
            Vamos conversar
          </span>
          <h2 className="max-w-lg font-display text-2xl uppercase tracking-[0.01em] text-balance text-white">
            Agende sua avaliação na clínica mais{" "}
            <span className="font-accent normal-case italic">linda</span> de
            Atibaia
          </h2>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 font-display text-[12.5px] tracking-[0.03em] text-accent-ink hover:bg-accent-strong"
            >
              Agendar pelo WhatsApp
            </a>
            <PillLink href="/faq" variant="ghost-light">
              Perguntas frequentes
            </PillLink>
          </div>
        </PhotoPlaceholder>
      </section>

      {/* Localização */}
      <section id="localizacao" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-24 md:px-8">
        <SectionHeading
          eyebrow="07 — Localização"
          title="Onde estamos"
          note="Em Vila Santista, Atibaia — fácil acesso e estacionamento na região."
        />
        <div className="grid gap-3 md:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden rounded-sm border border-line md:aspect-auto">
            <iframe
              src={mapsEmbedUrl}
              title={`Mapa — ${site.name}`}
              className="h-full min-h-[320px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex flex-col gap-3">
            <PhotoPlaceholder
              variant="ambiente"
              src={assetExists(facadePhoto.src) ? facadePhoto.src : undefined}
              alt={facadePhoto.alt}
              caption={assetExists(facadePhoto.src) ? undefined : "Fachada do prédio"}
              className="aspect-[4/3] md:flex-1"
            />
            <div className="flex flex-col gap-2 border border-line bg-bg-alt p-5">
              <span className="font-display text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                Endereço
              </span>
              <p className="text-sm text-ink">
                {address.line1}
                <br />
                {address.line2} — {address.zip}
              </p>

              <span className="mt-3 font-display text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                Horário de funcionamento
              </span>
              <p className="text-sm text-ink-muted">
                Fecha às 18h · horário completo por dia da semana a confirmar
                com a clínica.
              </p>

              <span className="mt-3 font-display text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                Telefone
              </span>
              <a
                href={`tel:+${site.whatsappNumber}`}
                className="text-sm text-ink hover:text-accent-strong"
              >
                {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
        <p className="mt-4 text-xs text-ink-muted">
          {assetExists(facadePhoto.src) ? null : "Foto da fachada a confirmar com a clínica. "}
          Endereço completo: {fullAddress}.
        </p>
      </section>
    </>
  );
}
