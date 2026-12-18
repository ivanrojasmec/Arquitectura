import { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { FAQS, IDEOLOGY_PILLARS, PROCESS_STEPS } from '../data/studioData';

export function IdeologySection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* IDEOLOGY & INTEGRITY SECTION (Dark Obsidian Editorial Contrast) */}
      <section id="ideologia" className="arch-grid-dark relative bg-[#0E1113] py-24 text-[#F6F4EF] sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Manifesto */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#C59B5F]" />
                <span className="font-mono text-xs tracking-[0.22em] text-[#C59B5F] uppercase">
                  Nuestra Ideología
                </span>
              </div>
              <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-white sm:text-5xl">
                Arquitectura recta, honesta y sin letras pequeñas.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-white/70 sm:text-base">
                Sabemos que construir una casa, abrir un negocio o levantar un edificio suele generar incertidumbre: presupuestos que cambian a mitad de obra, planos incompletos o promesas poco claras.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                En <strong className="font-semibold text-white">Arquistructur</strong> nacimos para cambiar esa experiencia. Nuestro compromiso es que entiendas cada plano, cada peso invertido y cada decisión técnica antes de construir.
              </p>

              {/* Integrity Seal */}
              <div className="mt-8 rounded-sm border border-[#C59B5F]/35 bg-[#161B1E] p-5">
                <div className="flex items-start gap-3.5">
                  <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#C59B5F]" />
                  <div>
                    <h3 className="font-serif text-xl font-medium text-white">
                      Compromiso de Transparencia Total
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/70">
                      Contrato claro por escrito, catálogo de conceptos abierto, reportes semanales con evidencia fotográfica y cero comisiones ocultas de proveedores.
                    </p>
                  </div>
                </div>
              </div>

              {/* Verifiable Studio Metrics */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <span className="font-serif text-3xl font-semibold text-[#C59B5F] sm:text-4xl">
                    100%
                  </span>
                  <span className="mt-1 block font-mono text-[10px] tracking-wider text-white/60 uppercase">
                    Presupuesto desglosado
                  </span>
                </div>
                <div>
                  <span className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                    +45
                  </span>
                  <span className="mt-1 block font-mono text-[10px] tracking-wider text-white/60 uppercase">
                    Proyectos entregados
                  </span>
                </div>
                <div>
                  <span className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                    4
                  </span>
                  <span className="mt-1 block font-mono text-[10px] tracking-wider text-white/60 uppercase">
                    Áreas especialistas
                  </span>
                </div>
              </div>
            </div>

            {/* Right 4 Pillars */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {IDEOLOGY_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#151A1D]/90 p-6 transition hover:border-[#C59B5F]/45"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold tracking-widest text-[#C59B5F]">
                      PILAR {pillar.number}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-medium text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6 h-[1px] w-12 bg-[#B85D3B]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS & FAQ SECTION (Light Warm Limestone) */}
      <section id="proceso" className="bg-[#F6F4EF] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B85D3B]" />
              <span className="font-mono text-xs tracking-[0.22em] text-[#B85D3B] uppercase">
                Cómo Trabajamos
              </span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#17191A] sm:text-5xl">
              Un proceso claro para que siempre sepas qué sigue
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative rounded-sm border border-[#17191A]/10 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#B85D3B] uppercase">
                    {item.step}
                  </span>
                  <span className="rounded-xs bg-[#ECE8DF] px-2 py-0.5 font-mono text-[10px] text-[#5A5E60]">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#17191A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A5E60]">
                  {item.detail}
                </p>
                <span className="mt-5 block font-mono text-[10px] text-[#17191A]/35">
                  0{idx + 1} / 04
                </span>
              </div>
            ))}
          </div>

          {/* Frequently Asked Questions */}
          <div className="mt-20 grid grid-cols-1 gap-10 border-t border-[#17191A]/12 pt-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.22em] text-[#B85D3B] uppercase">
                Dudas Frecuentes
              </span>
              <h3 className="mt-2 font-serif text-3xl font-medium text-[#17191A]">
                Claridad antes de dar el primer paso
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A5E60]">
                Si tienes una duda específica sobre tu terreno, permisos o cuándo conviene iniciar, escríbenos abajo sin compromiso.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-sm border border-[#17191A]/10 bg-white transition"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-semibold text-[#17191A] sm:text-base">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#B85D3B] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#17191A]/8 px-5 py-4 text-sm leading-relaxed text-[#5A5E60]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
