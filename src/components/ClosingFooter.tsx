import Image from "next/image";
import { ArrowRight, Zap } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/data/site";

export function ClosingFooter() {
  return (
    <footer className="bg-[#0B1017] text-white">
      <div className="relative overflow-hidden py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/cta-bg.jpg"
            alt="Infraestrutura elétrica industrial e eletrodutos em iluminação noturna"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#0B1017]/82"
          />
        </div>

        <div
          data-reveal-group="closing"
          className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8"
        >
          <p
            data-reveal
            className="text-[11px] font-semibold tracking-[0.22em] text-[#F5A623] uppercase"
          >
            ATENDIMENTO NO LOCAL • SÃO JOSÉ & GRANDE FLORIANÓPOLIS
          </p>
          <h2
            data-reveal
            className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]"
          >
            Precisa de um eletricista pontual e qualificado em São José ou
            Grande Florianópolis?
          </h2>
          <p
            data-reveal
            className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base"
          >
            Fale diretamente com o Júnior pelo WhatsApp para agendar uma visita
            técnica no seu imóvel ou solicitar atendimento emergencial.
          </p>
          <div data-reveal className="mt-8">
            <a
              href={BUSINESS.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#F5A623] px-7 py-4 text-xs font-semibold tracking-[0.18em] text-[#0B1017] uppercase transition-colors hover:bg-[#DC8F12]"
            >
              <span>FALAR COM O JÚNIOR NO WHATSAPP</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#F5A623]/40 bg-[#131A24] text-[#F5A623]">
              <Zap className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white">
                {BUSINESS.name}
              </p>
              <p className="mt-1 text-xs text-white/60">
                {BUSINESS.coverage} • {BUSINESS.hoursShort}
              </p>
            </div>
          </div>

          <nav
            aria-label="Navegação do rodapé"
            className="flex flex-wrap gap-x-6 gap-y-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium tracking-[0.18em] text-white/65 uppercase transition-colors hover:text-[#F5A623]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="tabular-nums text-xs text-white/65">
            WhatsApp:{" "}
            <a
              href={BUSINESS.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white transition-colors hover:text-[#F5A623]"
            >
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
