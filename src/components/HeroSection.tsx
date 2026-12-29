import Image from "next/image";
import {
  ArrowRight,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import { BUSINESS, HERO_PILLARS, type HeroPillar } from "@/data/site";

function PillarIcon({ name }: { name: HeroPillar["iconName"] }) {
  const props = {
    className: "h-4 w-4 stroke-[1.8] text-[#F5A623]",
    "aria-hidden": true as const,
  };
  switch (name) {
    case "star":
      return <Star {...props} />;
    case "map-pin":
      return <MapPin {...props} />;
    case "shield-check":
      return <ShieldCheck {...props} />;
    case "clock":
      return <Clock {...props} />;
  }
}

export function HeroSection() {
  return (
    <section
      id="topo"
      className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#0B1017]"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-desktop.jpg"
          alt="Quadro elétrico industrial e infraestrutura técnica da JE Soluções Elétricas"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="hidden object-cover object-center md:block"
        />
        <Image
          src="/images/hero-mobile.jpg"
          alt="Painel elétrico e eletrodutos técnicos instalados pela JE Soluções Elétricas"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="block object-cover object-center md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B1017] via-[#0B1017]/88 to-[#0B1017]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1017] via-transparent to-[#0B1017]/45"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-14 pb-10 sm:px-8 lg:pt-20 lg:pb-14">
        <div className="max-w-3xl">
          <div className="hero-reveal mb-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-[1px] w-8 bg-[#F5A623]"
            />
            <span className="text-[11px] font-semibold tracking-[0.22em] text-white/80 uppercase">
              SÃO JOSÉ & GRANDE FLORIANÓPOLIS - SC • RESIDENCIAL & COMERCIAL
            </span>
          </div>

          <h1 className="hero-reveal font-display text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
            Infraestrutura, manutenção e segurança elétrica{" "}
            <span className="text-[#F5A623]">dentro das normas.</span>
          </h1>

          <p className="hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Projetos de padrão de entrada, montagem de quadros de energia,
            reparos emergenciais, SPDA e carregadores para veículos elétricos —
            com atendimento técnico pontual diretamente no seu endereço.
          </p>

          <div className="hero-reveal mt-9 flex flex-wrap items-center gap-4">
            <a
              href={BUSINESS.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#F5A623] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#0B1017] uppercase transition-colors hover:bg-[#DC8F12]"
            >
              <span>FALAR COM O JÚNIOR</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </a>

            <a
              href="#servicos"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-white/25 bg-white/[0.03] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-sm transition-colors hover:border-[#F5A623] hover:text-[#F5A623]"
            >
              <span>VER SERVIÇOS</span>
              <ArrowRight className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8 lg:pb-10">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {HERO_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="hero-reveal rounded-sm border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition-colors hover:border-[#F5A623]/45"
            >
              <div className="flex items-center gap-2.5">
                <PillarIcon name={pillar.iconName} />
                <p className="tabular-nums font-display text-sm font-semibold tracking-tight text-white">
                  {pillar.title}
                </p>
              </div>
              <p className="tabular-nums mt-2 text-xs leading-relaxed text-white/65">
                {pillar.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
