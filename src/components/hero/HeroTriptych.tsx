import { useState } from 'react';
import { ArrowDown, Pause, Play, RotateCcw } from 'lucide-react';
import { ResidentialScene, type SceneStageInfo } from './ResidentialScene';
import { CommercialScene } from './CommercialScene';
import { BuildingVectorScene } from './BuildingVectorScene';
import { STUDIO_INFO } from '../../data/studioData';

const RESIDENTIAL_STEPS = ['Excavación', 'Losa', 'Muros', 'Arreglo', 'Final'];
const COMMERCIAL_STEPS = ['Público', 'Cocina', 'Sanitarios', 'Privado'];
const BUILDING_STEPS = ['Lateral', 'Vectores', 'Acometidas', 'Accesos'];

export function HeroTriptych() {
  const [hoveredPanel, setHoveredPanel] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const [resManual, setResManual] = useState<number | null>(null);
  const [comManual, setComManual] = useState<number | null>(null);
  const [bldManual, setBldManual] = useState<number | null>(null);

  const [resStage, setResStage] = useState<SceneStageInfo>({
    index: 0,
    label: '01 · Excavación',
    sublabel: 'Trazo, nivelación y excavación de cepas',
    progress: 0,
  });
  const [comStage, setComStage] = useState<SceneStageInfo>({
    index: 0,
    label: '01 · Área Pública',
    sublabel: 'Salón de comensales, barra y circulación fluida',
    progress: 0,
  });
  const [bldStage, setBldStage] = useState<SceneStageInfo>({
    index: 0,
    label: '01 · Vista Lateral',
    sublabel: 'Alzado arquitectónico y niveles de edificio',
    progress: 0,
  });

  const hasManualLock = resManual !== null || comManual !== null || bldManual !== null;

  const resetAllLoops = () => {
    setResManual(null);
    setComManual(null);
    setBldManual(null);
    setIsPaused(false);
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen w-full overflow-hidden bg-[#0E1113] text-[#F6F4EF]"
    >
      {/* 3-Panel Interactive Architectural Triptych */}
      <div className="grid h-screen min-h-[720px] w-full grid-cols-1 lg:grid-cols-3">
        {/* PANEL 1: CASA 3D EN CONSTRUCCIÓN */}
        <div
          onMouseEnter={() => setHoveredPanel(0)}
          onMouseLeave={() => setHoveredPanel(null)}
          className="group relative h-[34vh] min-h-[250px] w-full border-b border-white/10 lg:h-full lg:border-r lg:border-b-0"
        >
          <ResidentialScene
            isFocused={hoveredPanel === 0}
            isPaused={isPaused}
            manualStage={resManual}
            onStageChange={setResStage}
          />

          {/* Subtle gradient for legibility */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E1113]/70 via-transparent to-[#0E1113]/85" />

          {/* Top panel header */}
          <div className="pointer-events-none absolute top-20 left-5 right-5 flex items-start justify-between lg:top-24 lg:left-6 lg:right-6">
            <div>
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#C59B5F] uppercase">
                01 / Residencial 3D
              </span>
              <h2 className="mt-1 font-serif text-xl font-medium tracking-wide text-white lg:text-2xl">
                De la excavación a tu hogar
              </h2>
            </div>
            <span className="hidden rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-white/75 backdrop-blur-sm sm:inline-block">
              ESC 1:100
            </span>
          </div>

          {/* Bottom stage HUD + interactive pills */}
          <div className="absolute bottom-5 left-5 right-5 z-10 lg:bottom-8 lg:left-6 lg:right-6">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium tracking-wider text-[#E6C79C] uppercase">
                {resStage.label}
              </span>
              <span className="hidden text-xs text-white/65 xl:inline">
                {resStage.sublabel}
              </span>
            </div>

            {/* Stage selector pills */}
            <div className="flex flex-wrap gap-1.5">
              {RESIDENTIAL_STEPS.map((step, idx) => {
                const active = resStage.index === idx;
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setResManual(resManual === idx ? null : idx)}
                    className={`cursor-pointer rounded-sm border px-2 py-0.5 font-mono text-[10px] tracking-wide transition-all ${
                      active
                        ? 'border-[#C59B5F] bg-[#C59B5F]/25 text-white'
                        : 'border-white/15 bg-black/35 text-white/60 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {step}
                  </button>
                );
              })}
            </div>

            {/* Progress hairline */}
            <div className="mt-2.5 h-[2px] w-full overflow-hidden bg-white/15">
              <div
                className="h-full bg-[#C59B5F] transition-all duration-150"
                style={{ width: `${Math.round(resStage.progress * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* PANEL 2 (CENTRAL): ARREGLO DE NEGOCIO / COMERCIAL */}
        <div
          onMouseEnter={() => setHoveredPanel(1)}
          onMouseLeave={() => setHoveredPanel(null)}
          className="group relative h-[34vh] min-h-[250px] w-full border-b border-white/10 lg:h-full lg:border-r lg:border-b-0"
        >
          <CommercialScene
            isFocused={hoveredPanel === 1}
            isPaused={isPaused}
            manualStage={comManual}
            onStageChange={setComStage}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E1113]/70 via-transparent to-[#0E1113]/85" />

          <div className="pointer-events-none absolute top-6 left-5 right-5 flex items-start justify-between lg:top-24 lg:left-6 lg:right-6">
            <div>
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#B85D3B] uppercase">
                02 / Arquitectura Comercial
              </span>
              <h2 className="mt-1 font-serif text-xl font-medium tracking-wide text-white lg:text-2xl">
                Zonificación de tu negocio
              </h2>
            </div>
            <span className="hidden rounded-full border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-white/75 backdrop-blur-sm sm:inline-block">
              PLANTA OPERATIVA
            </span>
          </div>

          <div className="absolute bottom-5 left-5 right-5 z-10 lg:bottom-8 lg:left-6 lg:right-6">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium tracking-wider text-[#F4B183] uppercase">
                {comStage.label}
              </span>
              <span className="hidden text-xs text-white/65 xl:inline">
                {comStage.sublabel}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {COMMERCIAL_STEPS.map((step, idx) => {
                const active = comStage.index === idx;
                const dotColors = ['bg-[#C59B5F]', 'bg-[#F59E0B]', 'bg-[#38BDF8]', 'bg-[#34D399]'];
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setComManual(comManual === idx ? null : idx)}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[10px] tracking-wide transition-all ${
                      active
                        ? 'border-white/60 bg-white/15 text-white'
                        : 'border-white/15 bg-black/35 text-white/60 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${dotColors[idx]}`} />
                    {step}
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 h-[2px] w-full overflow-hidden bg-white/15">
              <div
                className="h-full bg-[#B85D3B] transition-all duration-150"
                style={{ width: `${Math.round(comStage.progress * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* PANEL 3 (DERECHO): EDIFICIO — LATERAL, VECTORES Y ACOMETIDAS */}
        <div
          onMouseEnter={() => setHoveredPanel(2)}
          onMouseLeave={() => setHoveredPanel(null)}
          className="group relative h-[36vh] min-h-[270px] w-full lg:h-full"
        >
          <BuildingVectorScene
            isFocused={hoveredPanel === 2}
            isPaused={isPaused}
            manualStage={bldManual}
            onStageChange={setBldStage}
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E1113]/70 via-transparent to-[#0E1113]/92" />

          <div className="pointer-events-none absolute top-6 left-5 right-5 flex items-start justify-between lg:top-24 lg:left-6 lg:right-6">
            <div>
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#38BDF8] uppercase">
                03 / Edificación & BIM
              </span>
              <h2 className="mt-1 font-serif text-xl font-medium tracking-wide text-white lg:text-2xl">
                Vectores, acometidas y accesos
              </h2>
            </div>
            <span className="hidden rounded-full border border-[#38BDF8]/30 bg-[#0c1a24]/60 px-2.5 py-1 font-mono text-[10px] text-[#7DD3FC] backdrop-blur-sm sm:inline-block">
              MEP · ESTRUCTURA
            </span>
          </div>

          {/* Stage controls positioned above the bottom-right Brand Signature */}
          <div className="absolute bottom-28 left-5 right-5 z-10 lg:bottom-36 lg:left-6 lg:right-6">
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium tracking-wider text-[#7DD3FC] uppercase">
                {bldStage.label}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {BUILDING_STEPS.map((step, idx) => {
                const active = bldStage.index === idx;
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setBldManual(bldManual === idx ? null : idx)}
                    className={`cursor-pointer rounded-sm border px-2 py-0.5 font-mono text-[10px] tracking-wide transition-all ${
                      active
                        ? 'border-[#38BDF8] bg-[#38BDF8]/20 text-white'
                        : 'border-white/15 bg-black/40 text-white/60 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {step}
                  </button>
                );
              })}
            </div>

            {/* Legend for pipes */}
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9px] text-white/65">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" /> Hidrosanitaria
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" /> Eléctrica
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" /> HVAC
              </span>
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" /> Accesos
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Presentation Controls (handy when presenting to clients in person) */}
      <div className="absolute top-[74px] left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 lg:flex">
        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#0E1113]/70 px-3 py-1.5 font-mono text-[10px] tracking-wider text-white/80 uppercase backdrop-blur-md transition hover:border-[#C59B5F] hover:text-white"
          title={isPaused ? 'Reanudar recorridos 3D' : 'Pausar recorridos 3D'}
        >
          {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          {isPaused ? 'Reanudar' : 'Pausar'}
        </button>
        {hasManualLock && (
          <button
            type="button"
            onClick={resetAllLoops}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C59B5F]/50 bg-[#C59B5F]/20 px-3 py-1.5 font-mono text-[10px] tracking-wider text-[#F6F4EF] uppercase backdrop-blur-md transition hover:bg-[#C59B5F]/35"
          >
            <RotateCcw className="h-3 w-3" />
            Automático
          </button>
        )}
      </div>

      {/* BRAND SIGNATURE — BOTTOM RIGHT (Lado derecho inferior, as requested) */}
      <div className="pointer-events-auto absolute right-5 bottom-5 z-20 max-w-md text-right sm:right-8 sm:bottom-7 lg:right-10 lg:bottom-8">
        <div className="inline-flex flex-col items-end rounded-sm border border-white/12 bg-[#0E1113]/75 px-5 py-4 shadow-2xl backdrop-blur-md sm:px-7 sm:py-5">
          <div className="flex items-center gap-2.5">
            <span className="h-[1px] w-8 bg-[#C59B5F]" />
            <span className="font-mono text-[10px] tracking-[0.28em] text-[#C59B5F] uppercase">
              Despacho de Arquitectura
            </span>
          </div>
          <h1 className="mt-1 font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {STUDIO_INFO.name}
          </h1>
          <p className="mt-1.5 text-xs font-light tracking-wide text-white/75 sm:text-sm">
            Casas · Interiores · Fraccionamientos · Edificios
          </p>
          <div className="mt-3.5 flex items-center gap-3">
            <a
              href="#cotizar"
              className="rounded-sm bg-[#B85D3B] px-4 py-2 text-xs font-medium tracking-wider text-white uppercase transition hover:bg-[#944629]"
            >
              Cotizar proyecto
            </a>
            <a
              href="#equipo"
              className="flex items-center gap-1.5 rounded-sm border border-white/25 px-3.5 py-2 text-xs font-medium tracking-wider text-white/90 uppercase transition hover:border-white hover:bg-white/10"
            >
              Conoce al equipo
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
