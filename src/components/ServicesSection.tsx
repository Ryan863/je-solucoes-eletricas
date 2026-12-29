"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check } from "lucide-react";
import {
  SERVICES,
  SERVICE_FILTERS,
  buildWhatsAppUrl,
  type ServiceCategoryId,
} from "@/data/site";

export function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategoryId>("all");

  const visibleServices =
    activeFilter === "all"
      ? SERVICES
      : SERVICES.filter((service) => service.id === activeFilter);

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.refresh();
    }
  }, [activeFilter]);

  return (
    <section
      id="servicos"
      className="border-b border-[#0B1017]/10 bg-[#FFFFFF] py-20 text-[#0B1017] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          data-reveal-group="services-header"
          className="flex flex-col justify-between gap-8 border-b border-[#0B1017]/10 pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl" data-reveal>
            <div className="mb-4 flex items-center gap-3">
              <span className="tabular-nums text-xs font-semibold tracking-[0.2em] text-[#DC8F12] uppercase">
                01 // PORTFÓLIO TÉCNICO
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B1017] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Soluções completas em elétrica residencial, comercial e mobilidade.
            </h2>
          </div>

          <p
            data-reveal
            className="max-w-md text-sm leading-relaxed text-[#0B1017]/70 sm:text-base"
          >
            Selecione a frente de atendimento para visualizar os serviços
            executados diretamente no seu endereço e solicitar orçamento pelo
            WhatsApp.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filtrar serviços por categoria"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {SERVICE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`min-h-[44px] cursor-pointer rounded-sm px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                  isActive
                    ? "bg-[#0B1017] text-[#F5A623]"
                    : "border border-[#0B1017]/15 bg-[#F4F6F9] text-[#0B1017]/75 hover:border-[#0B1017]/40 hover:text-[#0B1017]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div
          data-reveal-group="services-grid"
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8"
        >
          {visibleServices.map((service, idx) => {
            const isSingle = visibleServices.length === 1;
            const colSpanClass = isSingle
              ? "lg:col-span-12"
              : idx === 0 || idx === 3
                ? "lg:col-span-7"
                : "lg:col-span-5";

            return (
              <article
                key={service.id}
                data-reveal
                className={`group flex flex-col overflow-hidden rounded-sm border border-[#0B1017]/10 bg-[#F4F6F9] ${colSpanClass} ${
                  isSingle ? "lg:grid lg:grid-cols-12" : ""
                }`}
              >
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden bg-[#131A24] ${
                    isSingle ? "lg:col-span-6 lg:aspect-auto lg:min-h-[380px]" : ""
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes={
                      isSingle
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 1024px) 100vw, 58vw"
                    }
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B1017]/55 via-transparent to-transparent"
                  />
                  <span className="tabular-nums absolute top-4 left-4 rounded-sm border border-white/15 bg-[#0B1017]/88 px-3 py-1.5 text-xs font-semibold tracking-[0.2em] text-[#F5A623] backdrop-blur-sm">
                    {service.index}
                  </span>
                </div>

                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    isSingle ? "lg:col-span-6" : ""
                  }`}
                >
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#DC8F12] uppercase">
                      {service.category}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1017]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#0B1017]/75">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#0B1017]/10 pt-5">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-snug text-[#0B1017]/85"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 stroke-[2.2] text-[#DC8F12]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <a
                      href={buildWhatsAppUrl(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#0B1017] px-5 py-3 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#F5A623] hover:text-[#0B1017] sm:w-auto"
                    >
                      <span>SOLICITAR ESTE SERVIÇO</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 stroke-[2]"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
