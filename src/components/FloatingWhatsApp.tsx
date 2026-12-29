"use client";

import { MessageCircle } from "lucide-react";
import { BUSINESS } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <aside
      aria-label="Atendimento rápido pelo WhatsApp"
      className="fixed right-5 bottom-5 z-40"
    >
      <a
        href={BUSINESS.defaultWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com o Júnior pelo WhatsApp"
        className="group relative flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-[#F5A623] bg-[#0B1017]/95 px-4 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-lg shadow-black/40 backdrop-blur-md transition-colors hover:bg-[#F5A623] hover:text-[#0B1017]"
      >
        <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5A623] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F5A623] group-hover:bg-[#0B1017]" />
        </span>
        <MessageCircle className="h-4 w-4 stroke-[2]" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </aside>
  );
}
