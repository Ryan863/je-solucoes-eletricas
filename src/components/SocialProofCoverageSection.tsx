import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Star,
} from "lucide-react";
import {
  BUSINESS,
  FEATURED_TESTIMONIAL,
  REVIEW_HIGHLIGHTS,
} from "@/data/site";

export function SocialProofCoverageSection() {
  return (
    <section
      id="avaliacoes"
      className="bg-[#FFFFFF] pt-20 pb-20 text-[#0B1017] lg:pt-28 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          data-reveal-group="reviews"
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12"
        >
          <div data-reveal className="lg:col-span-5">
            <p className="tabular-nums text-xs font-semibold tracking-[0.2em] text-[#DC8F12] uppercase">
              04 // PROVA SOCIAL VERIFICADA
            </p>

            <div className="mt-5 flex items-baseline gap-4">
              <span className="tabular-nums font-display text-6xl font-bold tracking-tight text-[#0B1017] sm:text-7xl">
                {BUSINESS.rating}
              </span>
              <div>
                <div
                  className="flex items-center gap-1"
                  aria-label="Avaliação 5 de 5 estrelas no Google"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-5 w-5 fill-[#F5A623] text-[#F5A623]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="tabular-nums mt-1.5 text-sm font-semibold text-[#0B1017]/80">
                  {BUSINESS.reviewCount} avaliações no Google
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#0B1017]/75 sm:text-base">
              Pontos mais destacados pelos clientes residenciais e comerciais
              atendidos em São José e na Grande Florianópolis:
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {REVIEW_HIGHLIGHTS.map((highlight) => (
                <li
                  key={highlight}
                  className="rounded-sm border border-[#0B1017]/12 bg-[#F4F6F9] px-3 py-1.5 text-xs font-medium text-[#0B1017]/85"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="lg:col-span-7">
            <blockquote className="rounded-sm border-l-2 border-[#F5A623] bg-[#F4F6F9] p-8 sm:p-10">
              <Quote
                className="h-7 w-7 stroke-[1.6] text-[#DC8F12]"
                aria-hidden="true"
              />
              <p className="mt-5 font-display text-xl font-medium leading-snug tracking-tight text-[#0B1017] sm:text-2xl">
                “{FEATURED_TESTIMONIAL.quote}”
              </p>
              <footer className="mt-6 border-t border-[#0B1017]/10 pt-4 text-xs font-semibold tracking-[0.16em] text-[#0B1017]/65 uppercase">
                {FEATURED_TESTIMONIAL.source}
              </footer>
            </blockquote>
          </div>
        </div>

        <div
          id="cobertura"
          data-reveal-group="coverage"
          className="mt-16 rounded-sm border border-white/10 bg-[#131A24] p-8 text-white sm:p-10 lg:mt-20 lg:p-12"
        >
          <div
            id="contato"
            data-reveal
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-7">
              <p className="tabular-nums text-xs font-semibold tracking-[0.2em] text-[#F5A623] uppercase">
                05 // ÁREA DE COBERTURA & HORÁRIOS
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Atendimento técnico 100% no seu endereço.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Sem necessidade de deslocamento até balcão: o Júnior realiza a
                avaliação e a execução diretamente no seu imóvel residencial ou
                comercial.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex items-start gap-3.5 rounded-sm border border-white/10 bg-[#0B1017]/60 p-4">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.8] text-[#F5A623]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-white/55 uppercase">
                      REGIÃO ATENDIDA
                    </p>
                    <p className="mt-1 text-sm font-medium text-white">
                      {BUSINESS.coverage}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-sm border border-white/10 bg-[#0B1017]/60 p-4">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.8] text-[#F5A623]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-white/55 uppercase">
                      HORÁRIO DE ATENDIMENTO
                    </p>
                    <p className="tabular-nums mt-1 text-sm font-medium text-white">
                      {BUSINESS.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-sm border border-white/10 bg-[#0B1017] p-6 sm:p-8 lg:col-span-5">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F5A623] uppercase">
                CONTATO DIRETO COM O JÚNIOR
              </p>
              <p className="tabular-nums mt-3 font-display text-3xl font-bold tracking-tight text-white">
                {BUSINESS.phoneDisplay}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-white/65">
                Orçamentos, reparos emergenciais, quadros elétricos, SPDA e
                carregadores veiculares.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={BUSINESS.defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#F5A623] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#0B1017] uppercase transition-colors hover:bg-[#DC8F12]"
                >
                  <MessageCircle
                    className="h-4 w-4 stroke-[2]"
                    aria-hidden="true"
                  />
                  <span>CHAMAR NO WHATSAPP</span>
                  <ArrowRight
                    className="h-4 w-4 stroke-[2]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={BUSINESS.telHref}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-white/20 px-6 py-3 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:border-[#F5A623] hover:text-[#F5A623]"
                >
                  <Phone
                    className="h-3.5 w-3.5 stroke-[1.8]"
                    aria-hidden="true"
                  />
                  <span>LIGAR AGORA</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
