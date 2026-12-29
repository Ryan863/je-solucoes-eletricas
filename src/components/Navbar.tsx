"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, Phone, X, Zap } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/data/site";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0B1017]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="#topo"
            className="group flex items-center gap-3 text-left focus-visible:rounded-sm"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#F5A623]/40 bg-[#131A24] text-[#F5A623] transition-colors group-hover:border-[#F5A623] group-hover:bg-[#F5A623] group-hover:text-[#0B1017]">
              <Zap className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
                {BUSINESS.name}
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.2em] text-white/55 uppercase">
                {BUSINESS.coverageShort}
              </span>
            </span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-medium tracking-[0.18em] text-white/75 uppercase transition-colors hover:text-[#F5A623]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={BUSINESS.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[44px] items-center gap-2 rounded-sm bg-[#F5A623] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#0B1017] uppercase transition-colors hover:bg-[#DC8F12] sm:inline-flex"
            >
              <span>CHAMAR NO WHATSAPP</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#F5A623] hover:text-[#F5A623] lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B1017] px-6 py-6 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-[#F5A623]/40 bg-[#131A24] text-[#F5A623]">
                <Zap className="h-4 w-4 stroke-[2]" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-base font-bold text-white">
                  {BUSINESS.name}
                </p>
                <p className="text-[10px] tracking-[0.2em] text-white/55 uppercase">
                  {BUSINESS.coverageShort}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 text-white hover:border-[#F5A623] hover:text-[#F5A623]"
            >
              <X className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Links de navegação mobile"
            className="my-auto flex flex-col gap-3 py-8"
          >
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center justify-between border-b border-white/10 py-3 font-display text-2xl font-semibold tracking-tight text-white transition-colors hover:text-[#F5A623]"
              >
                <span>{link.label}</span>
                <span className="tabular-nums text-xs font-medium tracking-[0.2em] text-[#F5A623]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-white/10 pt-5">
            <div className="flex items-center justify-between text-xs text-white/70">
              <span>{BUSINESS.hours}</span>
              <a
                href={BUSINESS.telHref}
                className="tabular-nums inline-flex items-center gap-1.5 font-medium text-white hover:text-[#F5A623]"
              >
                <Phone className="h-3.5 w-3.5 stroke-[1.8]" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
            <a
              href={BUSINESS.defaultWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#F5A623] px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#0B1017] uppercase transition-colors hover:bg-[#DC8F12]"
            >
              <span>FALAR COM O JÚNIOR NO WHATSAPP</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
