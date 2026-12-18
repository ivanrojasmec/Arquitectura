import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

const NAV_LINKS = [
  { href: '#equipo', label: 'Equipo' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#ideologia', label: 'Filosofía' },
  { href: '#proceso', label: 'Proceso' },
  { href: '#cotizar', label: 'Cotizar y Cita' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#17191A]/10 bg-[#F6F4EF]/92 text-[#17191A] shadow-sm backdrop-blur-md'
          : 'bg-gradient-to-b from-[#0E1113]/85 to-transparent text-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="flex items-center gap-3">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-xs border font-serif text-lg font-semibold ${
              scrolled
                ? 'border-[#17191A]/25 bg-[#17191A] text-[#F6F4EF]'
                : 'border-white/30 bg-white/10 text-white'
            }`}
          >
            A
          </div>
          <div className="leading-none">
            <span className="font-serif text-xl font-semibold tracking-wide">
              {STUDIO_INFO.name}
            </span>
            <span
              className={`block font-mono text-[9px] tracking-[0.22em] uppercase ${
                scrolled ? 'text-[#5A5E60]' : 'text-white/65'
              }`}
            >
              Arquitectura & Ingeniería
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs font-medium tracking-[0.14em] uppercase transition ${
                link.href === '#cotizar'
                  ? scrolled
                    ? 'rounded-sm bg-[#B85D3B] px-4 py-2 text-white hover:bg-[#944629]'
                    : 'rounded-sm border border-[#C59B5F] bg-[#C59B5F]/20 px-4 py-2 text-white hover:bg-[#C59B5F]/35'
                  : scrolled
                    ? 'text-[#17191A]/80 hover:text-[#B85D3B]'
                    : 'text-white/85 hover:text-[#E6C79C]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          className="cursor-pointer rounded-sm p-2 md:hidden"
          aria-label="Abrir menú"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[#17191A]/10 bg-[#F6F4EF] px-6 py-5 text-[#17191A] shadow-lg md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium tracking-wider uppercase hover:text-[#B85D3B]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
