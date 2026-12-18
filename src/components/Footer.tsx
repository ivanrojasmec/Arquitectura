import { STUDIO_INFO } from '../data/studioData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0E1113] py-14 text-white/75">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-end">
        <div>
          <span className="font-serif text-3xl font-semibold tracking-wide text-white">
            {STUDIO_INFO.name}
          </span>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/60">
            {STUDIO_INFO.tagline} Consultoría, planos arquitectónicos, interiorismo comercial, fraccionamientos y edificación vertical.
          </p>
          <p className="mt-3 font-mono text-[11px] text-[#C59B5F]">
            {STUDIO_INFO.generalEmail} · {STUDIO_INFO.phone}
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <div className="flex flex-wrap gap-5 font-mono text-[11px] tracking-wider uppercase">
            <a href="#inicio" className="hover:text-white">Inicio</a>
            <a href="#equipo" className="hover:text-white">Equipo</a>
            <a href="#servicios" className="hover:text-white">Servicios</a>
            <a href="#ideologia" className="hover:text-white">Filosofía</a>
            <a href="#cotizar" className="hover:text-white">Cotizar</a>
          </div>
          <p className="font-mono text-[10px] text-white/40">
            © {new Date().getFullYear()} {STUDIO_INFO.name}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
