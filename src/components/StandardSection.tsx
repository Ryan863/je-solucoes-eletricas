import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BUSINESS, TECHNICAL_STANDARDS } from "@/data/site";

export function StandardSection() {
  return (
    <section
      id="seguranca"
      className="bg-[#0B1017] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          data-reveal-group="standard"
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14"
        >
          <div data-reveal className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-white/10 bg-[#131A24]">
              <Image
                src="/images/srv-padrao.jpg"
                alt="Padrão de entrada e eletrodutos alinhados com precisão técnica pela JE Soluções Elétricas"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B1017]/80 via-transparent to-transparent"
              />
              <div className="absolute right-5 bottom-5 left-5 border-t border-white/15 pt-4">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F5A623] uppercase">
                  RIGOR TÉCNICO • RESIDENCIAL & COMERCIAL
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div data-reveal>
              <p className="tabular-nums text-xs font-semibold tracking-[0.2em] text-[#F5A623] uppercase">
                02 // PADRÃO TÉCNICO
              </p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                Padrão Técnico JE Soluções Elétricas
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                Cada atendimento conduzido pelo Júnior combina diagnóstico
                objetivo, acabamento limpo e conformidade rigorosa com as normas
                de segurança elétrica.
              </p>
            </div>

            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {TECHNICAL_STANDARDS.map((item) => (
                <div
                  key={item.index}
                  data-reveal
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="tabular-nums font-display text-sm font-semibold tracking-[0.2em] text-[#F5A623] sm:col-span-2">
                    {item.index}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div data-reveal className="mt-8">
              <a
                href={BUSINESS.defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#F5A623] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#0B1017] uppercase transition-colors hover:bg-[#DC8F12]"
              >
                <span>SOLICITAR ATENDIMENTO TÉCNICO</span>
                <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
