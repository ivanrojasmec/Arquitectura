import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { ARCHITECTS, STUDIO_INFO, type Architect } from '../data/studioData';

interface QuoteSectionProps {
  onSelectArchitect: (architect: Architect) => void;
}

type ProjectCategory = 'casa' | 'negocio' | 'edificio' | 'fraccionamiento' | 'consultoria';

const PROJECT_OPTIONS: { id: ProjectCategory; label: string; archId: string; timingTip: string }[] = [
  {
    id: 'casa',
    label: 'Casa habitacional / Remodelación',
    archId: 'sofia',
    timingTip: 'Ideal comenzar con 2 a 3 meses de anticipación antes de obra para revisar terreno, proyecto 3D y licencias.',
  },
  {
    id: 'negocio',
    label: 'Negocio / Local / Interiores',
    archId: 'valeria',
    timingTip: 'Conviene evaluarlo antes de firmar contrato de renta o inicio de adecuaciones para validar cocina, sanitarios e instalaciones.',
  },
  {
    id: 'edificio',
    label: 'Edificio de oficinas o departamentos',
    archId: 'camila',
    timingTip: 'Recomendamos iniciar con estudio de normatividad, anteproyecto y coordinación BIM de acometidas para evitar sobrecostos.',
  },
  {
    id: 'fraccionamiento',
    label: 'Fraccionamiento / Masterplan',
    archId: 'renata',
    timingTip: 'El mejor momento es desde la evaluación del predio para planear lotificación, vialidades y etapas financieras.',
  },
  {
    id: 'consultoria',
    label: 'Consultoría / ¿Cuándo comenzar?',
    archId: 'renata',
    timingTip: 'Una primera sesión diagnóstica te dará claridad real sobre tiempos, permisos y presupuesto antes de gastar de más.',
  },
];

const STAGES = [
  'Solo tengo la idea / quiero orientación',
  'Ya tengo terreno o local',
  'Tengo planos y busco cotizar obra o revisión',
  'Quiero saber cuál es el mejor momento para empezar',
];

export function QuoteSection({ onSelectArchitect }: QuoteSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('casa');
  const [stage, setStage] = useState(STAGES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [modality, setModality] = useState<'presencial' | 'videollamada'>('presencial');
  const [preferredDate, setPreferredDate] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedOption = useMemo(
    () => PROJECT_OPTIONS.find((o) => o.id === category) ?? PROJECT_OPTIONS[0],
    [category]
  );

  const suggestedArchitect = useMemo(
    () => ARCHITECTS.find((a) => a.id === selectedOption.archId) ?? ARCHITECTS[0],
    [selectedOption]
  );

  const generalMailto = useMemo(() => {
    const subject = `Solicitud de cotización / cita — ${selectedOption.label} (${name || 'Nuevo cliente'})`;
    const body = [
      'Hola equipo de Arquistructur,',
      '',
      `Nombre: ${name || '[Sin especificar]'}`,
      `Correo: ${email || '[Sin especificar]'}`,
      `Teléfono: ${phone || '[Opcional]'}`,
      `Tipo de proyecto: ${selectedOption.label}`,
      `Etapa actual: ${stage}`,
      `Modalidad preferida de cita: ${modality === 'presencial' ? 'Presencial en despacho / sitio' : 'Videollamada'}`,
      `Fecha tentativa: ${preferredDate || 'Por acordar'}`,
      `Arquitecta sugerida inicialmente: ${suggestedArchitect.name}`,
      '',
      'Dudas o detalles del proyecto:',
      details || '[Sin comentarios adicionales]',
    ].join('\n');

    return `mailto:${STUDIO_INFO.generalEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [name, email, phone, selectedOption, stage, modality, preferredDate, suggestedArchitect, details]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="cotizar" className="border-t border-[#17191A]/10 bg-[#ECE8DF] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Guidance + Suggested Architect + Studio Contact */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B85D3B]" />
              <span className="font-mono text-xs tracking-[0.22em] text-[#B85D3B] uppercase">
                Cotización y Cita Inicial
              </span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#17191A] sm:text-5xl">
              Cuéntanos tu proyecto y demos el primer paso juntos
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5A5E60] sm:text-base">
              Tu mensaje llega al correo general de <strong className="text-[#17191A]">Arquistructur</strong>. Una de nuestras arquitectas lo revisará personalmente para resolver tus dudas, sugerirte con quién te conviene acercarte y agendar una cita para hablar a fondo de tu proyecto.
            </p>

            {/* Live Smart Recommendation Card */}
            <div className="mt-7 rounded-sm border border-[#B85D3B]/30 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-wider text-[#B85D3B] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Orientación inmediata según tu selección
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#5A5E60]">
                {selectedOption.timingTip}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#17191A]/10 pt-4">
                <div className="flex items-center gap-3">
                  <img
                    src={suggestedArchitect.image}
                    alt={suggestedArchitect.name}
                    className="h-11 w-11 rounded-full object-cover object-top ring-2 ring-[#B85D3B]/30"
                  />
                  <div>
                    <span className="block font-mono text-[10px] text-[#5A5E60] uppercase">
                      Especialista sugerida
                    </span>
                    <span className="text-sm font-semibold text-[#17191A]">
                      {suggestedArchitect.name}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectArchitect(suggestedArchitect)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-sm border border-[#17191A]/15 px-2.5 py-1.5 font-mono text-[10px] font-medium text-[#17191A] uppercase transition hover:border-[#B85D3B] hover:text-[#B85D3B]"
                >
                  Ver perfil
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* General Studio Info */}
            <div className="mt-7 space-y-3 border-t border-[#17191A]/12 pt-6 text-sm text-[#17191A]">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#B85D3B]" />
                <a
                  href={`mailto:${STUDIO_INFO.generalEmail}`}
                  className="font-mono text-xs font-medium hover:text-[#B85D3B]"
                >
                  {STUDIO_INFO.generalEmail}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#B85D3B]" />
                <span className="font-mono text-xs text-[#5A5E60]">{STUDIO_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#B85D3B]" />
                <span className="text-xs text-[#5A5E60]">{STUDIO_INFO.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#B85D3B]" />
                <span className="text-xs text-[#5A5E60]">{STUDIO_INFO.hours}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Quote & Appointment Form */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#17191A]/12 bg-[#F6F4EF] p-6 shadow-sm sm:p-9">
              {submitted ? (
                <div className="py-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-serif text-3xl font-semibold text-[#17191A]">
                    ¡Recibimos tu solicitud, {name}!
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A5E60]">
                    Tu consulta para <strong>{selectedOption.label}</strong> está lista para enviarse al correo general del despacho (
                    <span className="font-mono text-[#17191A]">{STUDIO_INFO.generalEmail}</span>).
                    Una arquitecta — idealmente <strong>{suggestedArchitect.name}</strong> — te responderá en menos de 24 horas hábiles para orientarte y confirmar tu cita.
                  </p>

                  <div className="mt-6 rounded-sm border border-[#17191A]/10 bg-white p-4 font-mono text-xs text-[#5A5E60]">
                    <p><strong className="text-[#17191A]">Proyecto:</strong> {selectedOption.label}</p>
                    <p className="mt-1"><strong className="text-[#17191A]">Etapa:</strong> {stage}</p>
                    <p className="mt-1">
                      <strong className="text-[#17191A]">Cita:</strong>{' '}
                      {modality === 'presencial' ? 'Presencial' : 'Videollamada'}{' '}
                      {preferredDate ? `· ${preferredDate}` : '· Fecha por confirmar'}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={generalMailto}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#B85D3B] px-5 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#944629]"
                    >
                      <Mail className="h-4 w-4" />
                      Enviar ahora por correo
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="cursor-pointer rounded-sm border border-[#17191A]/20 px-5 py-3 text-xs font-semibold tracking-wider text-[#17191A] uppercase transition hover:bg-white"
                    >
                      Editar o hacer otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Step 1: Project Type Selector */}
                  <div>
                    <label className="block font-mono text-[11px] font-semibold tracking-wider text-[#17191A] uppercase">
                      1. ¿Qué tipo de proyecto o consulta tienes?
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {PROJECT_OPTIONS.map((opt) => {
                        const active = category === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setCategory(opt.id)}
                            className={`cursor-pointer rounded-sm border px-3 py-2 text-xs font-medium transition ${
                              active
                                ? 'border-[#B85D3B] bg-[#B85D3B] text-white'
                                : 'border-[#17191A]/15 bg-white text-[#17191A]/80 hover:border-[#B85D3B]/50'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Current Stage */}
                  <div>
                    <label className="block font-mono text-[11px] font-semibold tracking-wider text-[#17191A] uppercase">
                      2. ¿En qué etapa te encuentras hoy?
                    </label>
                    <select
                      value={stage}
                      onChange={(e) => setStage(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-[#17191A]/15 bg-white px-3.5 py-2.5 text-sm text-[#17191A] outline-none transition focus:border-[#B85D3B]"
                    >
                      {STAGES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Step 3: Contact Details */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[10px] tracking-wider text-[#5A5E60] uppercase">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Ana Laura Torres"
                        className="mt-1.5 w-full rounded-sm border border-[#17191A]/15 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B85D3B]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] tracking-wider text-[#5A5E60] uppercase">
                        Correo electrónico *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@correo.com"
                        className="mt-1.5 w-full rounded-sm border border-[#17191A]/15 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B85D3B]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] tracking-wider text-[#5A5E60] uppercase">
                        Teléfono / WhatsApp (opcional)
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+52 55 0000 0000"
                        className="mt-1.5 w-full rounded-sm border border-[#17191A]/15 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B85D3B]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] tracking-wider text-[#5A5E60] uppercase">
                        Fecha tentativa para cita
                      </label>
                      <div className="relative mt-1.5">
                        <input
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full rounded-sm border border-[#17191A]/15 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B85D3B]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Modality */}
                  <div>
                    <span className="block font-mono text-[10px] tracking-wider text-[#5A5E60] uppercase">
                      Modalidad de cita preferida
                    </span>
                    <div className="mt-2 flex gap-3">
                      <button
                        type="button"
                        onClick={() => setModality('presencial')}
                        className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm border px-3 py-2.5 text-xs font-medium transition ${
                          modality === 'presencial'
                            ? 'border-[#17191A] bg-[#17191A] text-white'
                            : 'border-[#17191A]/15 bg-white text-[#17191A]'
                        }`}
                      >
                        <Calendar className="h-3.5 w-3.5" />
                        Presencial
                      </button>
                      <button
                        type="button"
                        onClick={() => setModality('videollamada')}
                        className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-sm border px-3 py-2.5 text-xs font-medium transition ${
                          modality === 'videollamada'
                            ? 'border-[#17191A] bg-[#17191A] text-white'
                            : 'border-[#17191A]/15 bg-white text-[#17191A]'
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" />
                        Videollamada
                      </button>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block font-mono text-[10px] tracking-wider text-[#5A5E60] uppercase">
                      Cuéntanos tus dudas, metros aproximados o cuándo quisieras empezar *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Ej. Tengo un terreno de 200 m² y quiero saber cuál es el mejor momento para empezar el proyecto de mi casa, cuánto tardan los planos y qué presupuesto considerar..."
                      className="mt-1.5 w-full rounded-sm border border-[#17191A]/15 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B85D3B]"
                    />
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-[#17191A]/10 pt-5 sm:flex-row sm:items-center">
                    <p className="text-xs text-[#5A5E60]">
                      Se enviará a{' '}
                      <span className="font-mono font-medium text-[#17191A]">
                        {STUDIO_INFO.generalEmail}
                      </span>
                    </p>
                    <button
                      type="submit"
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#B85D3B] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#944629] sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      Solicitar cotización y cita
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
