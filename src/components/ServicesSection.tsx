import { ArrowRight, Check } from 'lucide-react';
import { ARCHITECTS, SERVICES, type Architect } from '../data/studioData';

interface ServicesSectionProps {
  onSelectArchitect: (architect: Architect) => void;
}

export function ServicesSection({ onSelectArchitect }: ServicesSectionProps) {
  return (
    <section id="servicios" className="arch-grid-light border-y border-[#17191A]/10 bg-[#ECE8DF]/55 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B85D3B]" />
              <span className="font-mono text-xs tracking-[0.22em] text-[#B85D3B] uppercase">
                Servicios Arquitectónicos
              </span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#17191A] sm:text-5xl">
              Desde una consultoría puntual hasta la obra terminada
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5A5E60]">
            Acompañamos casas, negocios, fraccionamientos y edificios con entregables claros, normativos y pensados para construir sin sobresaltos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => {
            const specialist = ARCHITECTS.find((a) => a.id === service.recommendedArchitectId);
            return (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-sm border border-[#17191A]/10 bg-[#F6F4EF] p-7 transition hover:border-[#B85D3B]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold tracking-widest text-[#B85D3B]">
                      {service.code}
                    </span>
                    <span className="h-[1px] flex-1 mx-4 bg-[#17191A]/10" />
                    <span className="font-mono text-[10px] tracking-wider text-[#5A5E60] uppercase">
                      Alcance Modular
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#17191A] sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A5E60]">
                    {service.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-[#17191A]/10 pt-5">
                    {service.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-sm text-[#17191A]/85">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B85D3B]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {specialist && (
                  <div className="mt-6 flex items-center justify-between border-t border-[#17191A]/10 pt-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={specialist.image}
                        alt={specialist.name}
                        className="h-9 w-9 rounded-full object-cover object-top ring-1 ring-[#17191A]/15"
                      />
                      <div className="leading-tight">
                        <span className="block font-mono text-[10px] text-[#5A5E60] uppercase">
                          Líder de área
                        </span>
                        <span className="text-xs font-semibold text-[#17191A]">
                          {specialist.name}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectArchitect(specialist)}
                      className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-medium tracking-wider text-[#B85D3B] uppercase hover:underline"
                    >
                      Ver perfil
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
