import { ArrowUpRight, Award, Mail } from 'lucide-react';
import { ARCHITECTS, type Architect } from '../data/studioData';

interface TeamSectionProps {
  onSelectArchitect: (architect: Architect) => void;
}

export function TeamSection({ onSelectArchitect }: TeamSectionProps) {
  return (
    <section id="equipo" className="relative bg-[#F6F4EF] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#17191A]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B85D3B]" />
              <span className="font-mono text-xs tracking-[0.22em] text-[#B85D3B] uppercase">
                Nuestro Equipo
              </span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#17191A] sm:text-5xl">
              Cuatro especialistas, un mismo estándar de excelencia
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5A5E60] sm:text-base">
            Creemos en la cercanía real: conoce a las arquitectas titulares del despacho, su especialidad y sus obras realizadas para que elijas con total confianza quién acompañará tu proyecto.
          </p>
        </div>

        {/* Architects Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHITECTS.map((arch, idx) => (
            <article
              key={arch.id}
              onClick={() => onSelectArchitect(arch)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-sm border border-[#17191A]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#B85D3B]/40 hover:shadow-xl"
            >
              {/* Portrait */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE8DF]">
                <img
                  src={arch.image}
                  alt={arch.name}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1113]/75 via-transparent to-transparent opacity-80" />

                {/* Top Specialty Badge */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="rounded-xs bg-[#0E1113]/75 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#E6C79C] uppercase backdrop-blur-sm">
                    0{idx + 1} · {arch.specialtyTag}
                  </span>
                </div>

                {/* Bottom Name Overlay */}
                <div className="absolute right-4 bottom-4 left-4 text-white">
                  <h3 className="font-serif text-2xl font-semibold leading-tight">
                    {arch.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/80">{arch.role}</p>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#5A5E60]">
                    <Award className="h-3.5 w-3.5 text-[#B85D3B]" />
                    <span>{arch.yearsExperience} años de experiencia</span>
                  </div>
                  <p className="mt-3 text-sm font-medium text-[#17191A]">
                    {arch.specialty}
                  </p>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5A5E60]">
                    “{arch.quote}”
                  </p>
                </div>

                <div className="mt-5 border-t border-[#17191A]/10 pt-4">
                  <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-[#B85D3B] uppercase">
                    <span>Ver experiencia y proyectos</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 truncate font-mono text-[11px] text-[#5A5E60]">
                    <Mail className="h-3 w-3 shrink-0" />
                    <span className="truncate">{arch.email}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Trust helper banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-sm border border-[#17191A]/10 bg-[#ECE8DF]/70 px-6 py-5 sm:flex-row sm:items-center">
          <p className="text-sm text-[#17191A]">
            <strong className="font-semibold">¿No sabes con qué arquitecta empezar?</strong>{' '}
            <span className="text-[#5A5E60]">
              Escríbenos al correo general y evaluaremos tu proyecto para asignarte a la especialista ideal.
            </span>
          </p>
          <a
            href="#cotizar"
            className="shrink-0 rounded-sm bg-[#17191A] px-4 py-2.5 text-xs font-medium tracking-wider text-white uppercase transition hover:bg-[#B85D3B]"
          >
            Pedir orientación
          </a>
        </div>
      </div>
    </section>
  );
}
