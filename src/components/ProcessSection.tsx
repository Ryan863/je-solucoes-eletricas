import { PROCESS_STEPS } from "@/data/site";

export function ProcessSection() {
  return (
    <section className="border-y border-[#0B1017]/10 bg-[#F4F6F9] py-20 text-[#0B1017] lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal-group="process" className="space-y-12">
          <div data-reveal className="max-w-2xl">
            <p className="tabular-nums text-xs font-semibold tracking-[0.2em] text-[#DC8F12] uppercase">
              03 // COMO FUNCIONA O ATENDIMENTO
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0B1017] sm:text-4xl">
              Do contato inicial à energia restabelecida com segurança.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.index}
                data-reveal
                className="flex flex-col border-t-2 border-[#0B1017]/15 pt-6 transition-colors hover:border-[#F5A623]"
              >
                <span className="tabular-nums font-display text-2xl font-bold tracking-tight text-[#DC8F12]">
                  {step.index}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-[#0B1017]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#0B1017]/75">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
