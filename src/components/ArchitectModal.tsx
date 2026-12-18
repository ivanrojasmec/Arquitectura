import { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  GraduationCap,
  Mail,
  MapPin,
  Ruler,
  Send,
  X,
} from 'lucide-react';
import type { Architect } from '../data/studioData';

interface ArchitectModalProps {
  architect: Architect | null;
  onClose: () => void;
}

export function ArchitectModal({ architect, onClose }: ArchitectModalProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [projectType, setProjectType] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setSent(false);
    setCopied(false);
    setSenderName('');
    setSenderEmail('');
    setProjectType('');
    setMessage('');
  }, [architect?.id]);

  useEffect(() => {
    if (!architect) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [architect, onClose]);

  if (!architect) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(architect.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const mailtoHref = `mailto:${architect.email}?subject=${encodeURIComponent(
    `Consulta de proyecto — ${architect.shortName} (Arquistructur)`
  )}&body=${encodeURIComponent(
    `Hola ${architect.name},\n\nMi nombre es ${senderName || '[Tu nombre]'} y me gustaría cotizar o platicar sobre un proyecto (${projectType || architect.specialtyTag}):\n\n${message || '[Describe brevemente tu terreno, negocio o idea]'}\n\nMi correo de contacto: ${senderEmail || '[Tu correo]'}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1113]/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="architect-modal-title"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-sm border border-[#17191A]/15 bg-[#F6F4EF] text-[#17191A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="sticky top-4 right-4 z-20 float-right mr-4 mt-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#17191A]/15 bg-[#F6F4EF]/95 text-[#17191A] shadow-sm transition hover:bg-[#17191A] hover:text-white"
          aria-label="Cerrar perfil"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Top Profile Header */}
        <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-sm border border-[#17191A]/10 bg-[#ECE8DF]">
              <img
                src={architect.image}
                alt={architect.name}
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>

            {/* Direct Contact Card */}
            <div className="mt-4 rounded-sm border border-[#17191A]/10 bg-white p-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#B85D3B] uppercase">
                Contacto Directo
              </span>
              <div className="mt-2 flex items-center justify-between gap-2">
                <a
                  href={`mailto:${architect.email}`}
                  className="truncate font-mono text-xs font-medium text-[#17191A] hover:text-[#B85D3B]"
                >
                  {architect.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex shrink-0 cursor-pointer items-center gap-1 rounded-xs border border-[#17191A]/15 px-2 py-1 font-mono text-[10px] text-[#5A5E60] transition hover:border-[#B85D3B] hover:text-[#B85D3B]"
                >
                  {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  {copied ? 'Copiado' : 'Copiar'}
                </button>
              </div>
              <p className="mt-1.5 font-mono text-[11px] text-[#5A5E60]">
                {architect.license}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <span className="inline-block rounded-xs bg-[#B85D3B]/12 px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-[#B85D3B] uppercase">
              {architect.specialtyTag}
            </span>
            <h2
              id="architect-modal-title"
              className="mt-3 font-serif text-3xl font-semibold text-[#17191A] sm:text-4xl"
            >
              {architect.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#5A5E60]">{architect.role}</p>

            <div className="mt-4 flex flex-wrap gap-4 border-y border-[#17191A]/10 py-3 font-mono text-xs text-[#5A5E60]">
              <span className="flex items-center gap-1.5">
                <Award className="h-4 w-4 text-[#B85D3B]" />
                {architect.yearsExperience} años de trayectoria
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-[#B85D3B]" />
                {architect.specialty}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#17191A]/85 sm:text-base">
              {architect.bio}
            </p>

            {/* Education & Ideal For */}
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-sm border border-[#17191A]/10 bg-white p-4">
                <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-[#17191A] uppercase">
                  <GraduationCap className="h-4 w-4 text-[#B85D3B]" />
                  Formación y credenciales
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#5A5E60]">
                  {architect.education.map((edu) => (
                    <li key={edu} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B85D3B]" />
                      <span>{edu}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-sm border border-[#17191A]/10 bg-white p-4">
                <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-[#17191A] uppercase">
                  <CheckCircle2 className="h-4 w-4 text-[#B85D3B]" />
                  Ideal si buscas...
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#5A5E60]">
                  {architect.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C59B5F]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Projects Portfolio Section */}
        <div className="border-t border-[#17191A]/10 bg-[#ECE8DF]/55 px-6 py-8 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-6 bg-[#B85D3B]" />
            <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#B85D3B] uppercase">
              Proyectos Realizados y Experiencia Comprobable
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {architect.projects.map((proj) => (
              <div
                key={proj.id}
                className="overflow-hidden rounded-sm border border-[#17191A]/10 bg-white shadow-xs"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-[#161B1E]">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-xs bg-[#0E1113]/80 px-2.5 py-1 font-mono text-[10px] text-[#E6C79C] backdrop-blur-sm">
                    {proj.year} · {proj.category}
                  </span>
                </div>
                <div className="p-5">
                  <h4 className="font-serif text-2xl font-semibold text-[#17191A]">
                    {proj.title}
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-[#5A5E60]">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#B85D3B]" />
                      {proj.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Ruler className="h-3.5 w-3.5 text-[#B85D3B]" />
                      {proj.area}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-medium text-[#17191A]">
                    Rol: <span className="font-normal text-[#5A5E60]">{proj.role}</span>
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#5A5E60]">
                    {proj.summary}
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {proj.deliverables.map((del) => (
                      <span
                        key={del}
                        className="rounded-xs bg-[#F6F4EF] px-2 py-0.5 font-mono text-[10px] text-[#17191A]/80"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Direct Message Form to this Architect */}
        <div className="border-t border-[#17191A]/10 bg-white px-6 py-8 sm:px-10">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#B85D3B] uppercase">
                Mensaje Directo de Proyecto o Cotización
              </span>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#17191A]">
                Escribir directamente a {architect.name}
              </h3>
            </div>
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 self-start rounded-sm border border-[#17191A]/20 px-3.5 py-2 font-mono text-xs text-[#17191A] transition hover:border-[#B85D3B] hover:text-[#B85D3B]"
            >
              <Mail className="h-3.5 w-3.5" />
              Abrir en mi correo
            </a>
          </div>

          {sent ? (
            <div className="mt-5 rounded-sm border border-emerald-700/20 bg-emerald-50 p-5 text-emerald-950">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <div>
                  <h4 className="font-semibold">Mensaje preparado para {architect.name}</h4>
                  <p className="mt-1 text-sm text-emerald-900/80">
                    Hemos registrado tu solicitud para enviarse a <strong>{architect.email}</strong>. Si deseas enviarlo también desde tu aplicación de correo ahora mismo, haz clic en el botón de abajo.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-emerald-800 px-4 py-2 text-xs font-medium tracking-wider text-white uppercase hover:bg-emerald-900"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Enviar por correo ({architect.email})
                    </a>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="cursor-pointer rounded-sm border border-emerald-800/30 px-4 py-2 text-xs font-medium text-emerald-900 hover:bg-emerald-100"
                    >
                      Enviar otro mensaje
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block font-mono text-[10px] tracking-wider text-[#5A5E60] uppercase">
                  Tu nombre *
                </label>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Ej. Carlos Ramírez"
                  className="mt-1.5 w-full rounded-sm border border-[#17191A]/15 bg-[#F6F4EF]/60 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B85D3B] focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] tracking-wider text-[#5A5E60] uppercase">
                  Tu correo *
                </label>
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  className="mt-1.5 w-full rounded-sm border border-[#17191A]/15 bg-[#F6F4EF]/60 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B85D3B] focus:bg-white"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] tracking-wider text-[#5A5E60] uppercase">
                  Tipo de proyecto
                </label>
                <input
                  type="text"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  placeholder={`Ej. ${architect.specialtyTag}`}
                  className="mt-1.5 w-full rounded-sm border border-[#17191A]/15 bg-[#F6F4EF]/60 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B85D3B] focus:bg-white"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block font-mono text-[10px] tracking-wider text-[#5A5E60] uppercase">
                  Cuéntale sobre tu proyecto o cotización *
                </label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ubicación, metros aproximados, si ya cuentas con terreno o local, y cuándo te gustaría comenzar..."
                  className="mt-1.5 w-full rounded-sm border border-[#17191A]/15 bg-[#F6F4EF]/60 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B85D3B] focus:bg-white"
                />
              </div>
              <div className="flex items-center justify-between sm:col-span-3">
                <p className="text-xs text-[#5A5E60]">
                  Destino: <span className="font-mono text-[#17191A]">{architect.email}</span>
                </p>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-[#B85D3B] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#944629]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Enviar mensaje a {architect.shortName.split(' ')[0]}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
