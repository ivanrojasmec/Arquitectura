export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  area: string;
  role: string;
  image: string;
  summary: string;
  deliverables: string[];
}

export interface Architect {
  id: string;
  name: string;
  shortName: string;
  role: string;
  specialty: string;
  specialtyTag: string;
  email: string;
  phone: string;
  license: string;
  yearsExperience: number;
  image: string;
  quote: string;
  bio: string;
  education: string[];
  idealFor: string[];
  projects: ProjectItem[];
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  includes: string[];
  recommendedArchitectId: string;
}

export const STUDIO_INFO = {
  name: 'Arquistructur',
  tagline: 'Arquitectura honesta, clara y habitable.',
  generalEmail: 'contacto@arquistructur.mx',
  phone: '+52 (55) 4820 1940',
  location: 'Ciudad de México · Querétaro · Guadalajara',
  hours: 'Lunes a Viernes, 9:00 – 19:00 h · Sábados con cita previa',
};

export const ARCHITECTS: Architect[] = [
  {
    id: 'sofia',
    name: 'Arq. Sofía Mendoza',
    shortName: 'Sofía Mendoza',
    role: 'Socia Fundadora · Dirección Residencial',
    specialty: 'Casas Habitacionales y Proyectos Llave en Mano',
    specialtyTag: 'Residencial & Casas',
    email: 'sofia.mendoza@arquistructur.mx',
    phone: '+52 (55) 4820 1941',
    license: 'Céd. Prof. 10849215 · UNAM',
    yearsExperience: 11,
    image: './images/arch-sofia.jpg',
    quote: 'Cada casa debe responder a cómo vives hoy y a cómo crecerá tu familia mañana, sin sorpresas en el presupuesto.',
    bio: 'Especialista en vivienda unifamiliar de principio a fin: desde el análisis de terreno y orientación solar hasta la cimentación, estructura, acabados y entrega de llaves. Coordina presupuestos transparentes por partida y bitácoras semanales para que el cliente siempre sepa en qué se invierte cada peso.',
    education: [
      'Licenciatura en Arquitectura — Facultad de Arquitectura, UNAM',
      'Especialidad en Dirección y Administración de Obra — CMIC',
      'Certificación en Arquitectura Bioclimática y Eficiencia Térmica',
    ],
    idealFor: [
      'Construcción de casa desde cero en terreno propio',
      'Ampliaciones estructurales y remodelación integral de vivienda',
      'Consultoría previa antes de comprar un terreno',
    ],
    projects: [
      {
        id: 'casa-encino',
        title: 'Casa Encino',
        category: 'Vivienda Unifamiliar',
        location: 'Juriquilla, Querétaro',
        year: '2025',
        area: '340 m²',
        role: 'Proyecto Arquitectónico, Ejecutivo y Dirección de Obra',
        image: './images/proj-casa.jpg',
        summary: 'Residencia de dos niveles en concreto aparente y celosías de encino, resuelta alrededor de un patio central con espejo de agua y ventilación cruzada natural.',
        deliverables: ['Planos ejecutivos', 'Cálculo estructural', 'Supervisión integral', 'Presupuesto cerrado'],
      },
      {
        id: 'casa-piedra-alta',
        title: 'Casa Piedra Alta',
        category: 'Residencia en Terreno en Pendiente',
        location: 'Valle de Bravo, Edo. Mex.',
        year: '2024',
        area: '410 m²',
        role: 'Anteproyecto, Proyecto Ejecutivo y Obra',
        image: './images/proj-fraccionamiento.jpg',
        summary: 'Vivienda escalonada que respeta la topografía natural y reduce excavaciones innecesarias, logrando un ahorro del 18% en cimentación.',
        deliverables: ['Estudio topográfico', 'Diseño bioclimático', 'Control presupuestal'],
      },
    ],
  },
  {
    id: 'valeria',
    name: 'Arq. Valeria Castrejón',
    shortName: 'Valeria Castrejón',
    role: 'Directora de Interiorismo y Espacios Comerciales',
    specialty: 'Negocios, Restaurantes, Oficinas e Interiores',
    specialtyTag: 'Comercial & Interiores',
    email: 'valeria.castrejon@arquistructur.mx',
    phone: '+52 (55) 4820 1942',
    license: 'Céd. Prof. 11420873 · IBERO',
    yearsExperience: 9,
    image: './images/arch-valeria.jpg',
    quote: 'Un buen local comercial no solo se ve bien: hace que la cocina fluya, el equipo trabaje cómodo y el cliente quiera volver.',
    bio: 'Experta en arquitectura interior y operación comercial. Diseña restaurantes, cafeterías, clínicas, tiendas y oficinas cuidando al detalle los flujos entre áreas públicas, privadas, cocinas y sanitarios, cumpliendo normas de salubridad, accesibilidad e iluminación.',
    education: [
      'Licenciatura en Arquitectura — Universidad Iberoamericana',
      'Maestría en Diseño de Interiores y Espacios Comerciales — CENTRO',
      'Diplomado en Iluminación Arquitectónica y Acústica',
    ],
    idealFor: [
      'Adecuación de locales comerciales, restaurantes y cafeterías',
      'Diseño de interiores residenciales y mobiliario a la medida',
      'Redistribución de oficinas, consultorios y espacios de atención',
    ],
    projects: [
      {
        id: 'bistro-brasa',
        title: 'Bistró Brasa & Barro',
        category: 'Restaurante y Cocina Abierta',
        location: 'Colonia Roma, CDMX',
        year: '2025',
        area: '215 m²',
        role: 'Diseño Interior, Zonificación Operativa e Iluminación',
        image: './images/proj-comercial.jpg',
        summary: 'Reconfiguración completa separando circulación de comensales, cocina de producción, barra, sanitarios accesibles y oficina privada en planta eficiente.',
        deliverables: ['Zonificación operativa', 'Planos de mobiliario', 'Extracción e iluminación', 'Obra llave en mano'],
      },
      {
        id: 'estudio-norte',
        title: 'Oficinas Estudio Norte',
        category: 'Espacio Corporativo',
        location: 'Zapopan, Jalisco',
        year: '2024',
        area: '290 m²',
        role: 'Interiorismo y Adecuación de Instalaciones',
        image: './images/proj-edificio.jpg',
        summary: 'Transformación de piso en obra gris a oficinas híbridas con salas acústicas, recepción luminosa y kitchenette para 32 colaboradores.',
        deliverables: ['Layout corporativo', 'Acústica', 'Voz y datos', 'Supervisión'],
      },
    ],
  },
  {
    id: 'camila',
    name: 'Arq. Camila Orozco',
    shortName: 'Camila Orozco',
    role: 'Directora de Edificación Vertical e Ingenierías BIM',
    specialty: 'Edificios, Departamentos, Estructura y Acometidas',
    specialtyTag: 'Edificios & BIM',
    email: 'camila.orozco@arquistructur.mx',
    phone: '+52 (55) 4820 1943',
    license: 'Céd. Prof. 09837164 · IPN',
    yearsExperience: 13,
    image: './images/arch-camila.jpg',
    quote: 'La rectitud de un edificio empieza en lo que no se ve: su esqueleto estructural, sus tuberías y sus accesos bien resueltos.',
    bio: 'Especialista en desarrollo vertical de departamentos, edificios de oficinas y coordinación BIM de instalaciones (hidrosanitarias, eléctricas, HVAC, pluviales y accesos de emergencia). Evita cruces y retrabajos en obra modelando cada tubería antes de colar el primer metro cúbico.',
    education: [
      'Ingeniería Arquitectónica — ESIA Tecamachalco, IPN',
      'Maestría en BIM Management y Coordinación de Instalaciones',
      'Directora Responsable de Obra (DRO) — Registro Vigente',
    ],
    idealFor: [
      'Edificios de departamentos o torres de oficinas',
      'Proyectos ejecutivos completos con ingenierías MEP en BIM',
      'Dictámenes técnicos, licencias de construcción y normatividad',
    ],
    projects: [
      {
        id: 'torre-alameda',
        title: 'Torre Alameda 142',
        category: 'Edificio de Departamentos y Oficinas',
        location: 'Narvarte, CDMX',
        year: '2025',
        area: '2,450 m²',
        role: 'Proyecto Ejecutivo BIM, Coordinación MEP y DRO',
        image: './images/proj-edificio.jpg',
        summary: 'Edificio de 8 niveles con 16 departamentos, locales en planta baja, núcleo central de elevador, cisterna pluvial y ductos registrables para mantenimiento sencillo.',
        deliverables: ['Modelo BIM LOD 350', 'Ingenierías MEP', 'Trámite de licencias', 'Supervisión técnica'],
      },
      {
        id: 'corporativo-sur',
        title: 'Centro Médico & Oficinas Sur',
        category: 'Edificación Vertical',
        location: 'Querétaro, Qro.',
        year: '2024',
        area: '1,800 m²',
        role: 'Coordinación Estructural e Instalaciones',
        image: './images/proj-comercial.jpg',
        summary: 'Edificio mixto de 5 niveles con accesibilidad universal, circulaciones diferenciadas de servicio y sistema centralizado de climatización.',
        deliverables: ['Planos de acometidas', 'Seguridad estructural', 'Dictamen de protección civil'],
      },
    ],
  },
  {
    id: 'renata',
    name: 'Arq. Renata Villalobos',
    shortName: 'Renata Villalobos',
    role: 'Directora de Urbanismo, Fraccionamientos y Consultoría',
    specialty: 'Fraccionamientos, Masterplans y Viabilidad',
    specialtyTag: 'Fraccionamientos & Consultoría',
    email: 'renata.villalobos@arquistructur.mx',
    phone: '+52 (55) 4820 1944',
    license: 'Céd. Prof. 10519482 · ITESO',
    yearsExperience: 10,
    image: './images/arch-renata.jpg',
    quote: 'Antes de trazar una sola línea, analizamos normatividad, costos y tiempos reales para que tu inversión nazca sobre suelo firme.',
    bio: 'Lidera proyectos de conjuntos habitacionales, fraccionamientos y estudios de viabilidad arquitectónica y urbana. Ayuda a inversionistas y familias a saber exactamente qué se puede construir en su predio, qué permisos requieren y cuál es el momento óptimo para iniciar.',
    education: [
      'Licenciatura en Arquitectura — ITESO Guadalajara',
      'Especialidad en Planeación Urbana y Desarrollo Inmobiliario',
      'Consultora en Normatividad Urbana y Uso de Suelo',
    ],
    idealFor: [
      'Planeación de fraccionamientos y conjuntos residenciales',
      'Consultoría inicial: ¿qué puedo construir y cuánto cuesta?',
      'Regularización de planos, uso de suelo y estrategia por etapas',
    ],
    projects: [
      {
        id: 'privada-sabinos',
        title: 'Privada Los Sabinos',
        category: 'Fraccionamiento Residencial',
        location: 'El Marqués, Querétaro',
        year: '2025',
        area: '18,500 m²',
        role: 'Masterplan, Lotificación y Prototipos de Vivienda',
        image: './images/proj-fraccionamiento.jpg',
        summary: 'Conjunto sustentable de 36 viviendas con andadores peatonales arbolados, parque central, caseta de acceso controlada e infraestructura subterránea.',
        deliverables: ['Masterplan urbano', 'Lotificación y vialidades', '3 prototipos de casa', 'Gestión normativa'],
      },
      {
        id: 'conjunto-olivos',
        title: 'Conjunto Olivos',
        category: 'Desarrollo Habitacional Horizontal',
        location: 'Tlajomulco, Jalisco',
        year: '2024',
        area: '9,200 m²',
        role: 'Estudio de Viabilidad y Proyecto Maestro',
        image: './images/proj-casa.jpg',
        summary: 'Desarrollo de 18 casas en condominio optimizando áreas comunes y eficiencia constructiva por etapas.',
        deliverables: ['Viabilidad normativa', 'Anteproyecto maestro', 'Cronograma financiero'],
      },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'consultoria',
    code: '01',
    title: 'Consultoría y Viabilidad',
    description:
      'Te decimos la verdad técnica antes de invertir: qué permite el uso de suelo, qué presupuesto real necesitas y cuál es el mejor momento para empezar.',
    includes: [
      'Revisión de terreno y normativa local',
      'Estimado real de inversión y tiempos',
      'Ruta crítica de permisos y licencias',
    ],
    recommendedArchitectId: 'renata',
  },
  {
    id: 'planos',
    code: '02',
    title: 'Planos Arquitectónicos y Ejecutivos',
    description:
      'Planos claros, exactos y listos para construir sin improvisaciones en obra: arquitectura, estructura e ingenierías coordinadas.',
    includes: [
      'Anteproyecto y recorridos 3D',
      'Planos constructivos, cotas y detalles',
      'Instalaciones hidrosanitarias, eléctricas y especiales',
    ],
    recommendedArchitectId: 'camila',
  },
  {
    id: 'interiores',
    code: '03',
    title: 'Interiorismo Comercial y Residencial',
    description:
      'Diseñamos la distribución funcional y la experiencia sensorial de negocios, restaurantes, oficinas y hogares con ergonomía y carácter.',
    includes: [
      'Zonificación pública, privada y operativa',
      'Catálogo de materiales, iluminación y mobiliario',
      'Supervisión de acabados y equipamiento',
    ],
    recommendedArchitectId: 'valeria',
  },
  {
    id: 'integral',
    code: '04',
    title: 'Proyecto Completo y Supervisión de Obra',
    description:
      'Acompañamiento integral desde la excavación hasta la entrega de llaves, con presupuesto transparente por partida y bitácora semanal.',
    includes: [
      'Presupuesto desglosado sin costos ocultos',
      'Calendario de obra y reportes fotográficos',
      'Garantía de calidad y entrega documentada',
    ],
    recommendedArchitectId: 'sofia',
  },
];

export const IDEOLOGY_PILLARS = [
  {
    number: '01',
    title: 'Honestidad desde el primer presupuesto',
    description:
      'No inflamos metrajes ni ocultamos partidas. Entregamos catálogos de conceptos claros donde ves materiales, mano de obra y honorarios por separado.',
  },
  {
    number: '02',
    title: 'Rectitud técnica y cumplimiento normativo',
    description:
      'Cada plano respeta reglamentos de construcción, seguridad estructural y normas de instalaciones. Preferimos prevenir un problema en papel que corregirlo en concreto.',
  },
  {
    number: '03',
    title: 'Cercanía real con tu proyecto',
    description:
      'Te sientes parte del proceso desde el día uno: modelos 3D comprensibles, visitas guiadas en obra y comunicación directa con la arquitecta titular de tu proyecto.',
  },
  {
    number: '04',
    title: 'Sin comisiones ocultas de proveedores',
    description:
      'Recomendamos materiales y contratistas por su desempeño y durabilidad, nunca por sobreprecios escondidos. Tu inversión se refleja directamente en tu espacio.',
  },
];

export const PROCESS_STEPS = [
  {
    step: 'Fase 01',
    title: 'Escucha y Diagnóstico',
    duration: '1 semana',
    detail: 'Reunión inicial para conocer tus necesidades, terreno o local, presupuesto real y definir con qué arquitecta especialista trabajarás.',
  },
  {
    step: 'Fase 02',
    title: 'Anteproyecto y Modelo 3D',
    duration: '2–3 semanas',
    detail: 'Propuesta espacial en plantas y 3D para que recorras tu casa, negocio o edificio y hagamos ajustes antes de entrar a ingeniería.',
  },
  {
    step: 'Fase 03',
    title: 'Proyecto Ejecutivo e Ingenierías',
    duration: '3–5 semanas',
    detail: 'Planos constructivos, estructura, acometidas, tuberías, catálogo de conceptos y gestión de licencias municipales.',
  },
  {
    step: 'Fase 04',
    title: 'Obra y Entrega Transparente',
    duration: 'Según alcance',
    detail: 'Ejecución o supervisión con reportes semanales de avance físico-financiero, control de calidad y entrega con planos as-built.',
  },
];

export const FAQS = [
  {
    q: '¿Cuál es el mejor momento para acercarme al despacho?',
    a: 'Incluso antes de comprar un terreno o rentar un local comercial. Una consultoría temprana evita gastos imprevistos en cimentación, adecuaciones eléctricas o restricciones de uso de suelo.',
  },
  {
    q: '¿Puedo contratar solo los planos o una consultoría sin la obra?',
    a: 'Sí. Ofrecemos servicios modulares: desde una sesión de consultoría o levantamiento de planos arquitectónicos hasta el proyecto ejecutivo completo o la supervisión integral de obra.',
  },
  {
    q: '¿Cómo garantizan transparencia en el presupuesto?',
    a: 'Trabajamos con contrato formal, alcances por escrito y catálogo de conceptos desglosado. Si decides construir con nosotros, recibes reportes semanales con evidencia fotográfica y comprobantes.',
  },
  {
    q: '¿Cómo sé con qué arquitecta del equipo me conviene trabajar?',
    a: 'Puedes revisar los perfiles y proyectos de nuestras 4 arquitectas arriba o escribirnos en el formulario general. Evaluamos tu caso y te asignamos a la especialista ideal para una primera cita.',
  },
];
