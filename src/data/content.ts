import {
  Activity,
  AirVent,
  Blinds,
  ClipboardCheck,
  Droplets,
  Frame,
  Hammer,
  LampCeiling,
  Lightbulb,
  PaintRoller,
  Siren,
  type LucideIcon,
} from 'lucide-react'

/* ──────────────────────────────────────────────────────────────
 * Datos de negocio — reemplazar con información real cuando esté lista.
 * ────────────────────────────────────────────────────────────── */

export const BRAND = {
  name: 'Servicios Integrales ARQ & Co',
  short: 'ARQ & Co',
  email: 'servicios.arqco@gmail.com',
  whatsappNumber: '50254401312', // formato internacional, sin "+" ni espacios
  phoneDisplay: '+502 5440-1312',
  city: 'Ciudad de Guatemala',
  hours: 'Lun – Sáb · 7:00 – 20:00 · Trabajos nocturnos bajo agenda',
}

export type ServiceId =
  | 'pintura'
  | 'iluminacion'
  | 'espejos'
  | 'aire'
  | 'plomeria'
  | 'persianas'
  | 'mobiliario'
  | 'diseno-iluminacion'

/** Lo mínimo que comparte todo lo que se puede cotizar. */
export interface Quotable {
  id: ServiceId
  title: string
  short: string
  description: string
  bullets: string[]
  icon: LucideIcon
}

export interface Service extends Quotable {
  num: string
  turnaround: string
}

export const SERVICES: Service[] = [
  {
    id: 'pintura',
    num: '01',
    title: 'Pintura & Acabados',
    short: 'Pintura',
    description:
      'Repintado de muros, fachadas interiores y vitrinas con pinturas de bajo olor y secado rápido para reabrir sin afectar tu operación.',
    bullets: ['Pintura lavable de bajo olor', 'Resanes y texturas', 'Colores de marca exactos'],
    icon: PaintRoller,
    turnaround: '1 – 2 noches',
  },
  {
    id: 'iluminacion',
    num: '02',
    title: 'Iluminación & Electricidad',
    short: 'Iluminación',
    description:
      'Diseño y montaje de iluminación LED para exhibición, rieles, spots y revisión de tableros para que tu mercadería luzca y tu local sea seguro.',
    bullets: ['Rieles y spots LED', 'Tableros y circuitos', 'Ahorro energético'],
    icon: Lightbulb,
    turnaround: '24 – 48 h',
  },
  {
    id: 'espejos',
    num: '03',
    title: 'Espejos & Montaje Comercial',
    short: 'Espejos y montaje',
    description:
      'Instalación de espejos de probador, repisas, exhibidores, rótulos interiores y adornos de temporada con anclajes certificados.',
    bullets: ['Espejos de cuerpo completo', 'Exhibidores y repisas', 'Decoración de temporada'],
    icon: Frame,
    turnaround: 'Mismo día',
  },
  {
    id: 'aire',
    num: '04',
    title: 'Aire Acondicionado',
    short: 'Aire acondicionado',
    description:
      'Mantenimiento preventivo, limpieza de filtros, recarga y diagnóstico de equipos tipo split y cassette para mantener a tus clientes cómodos.',
    bullets: ['Limpieza y desinfección', 'Recarga de gas', 'Plan preventivo trimestral'],
    icon: AirVent,
    turnaround: '24 h',
  },
  {
    id: 'plomeria',
    num: '05',
    title: 'Plomería',
    short: 'Plomería',
    description:
      'Reparación de fugas, baños de empleados y clientes, lavamanos y drenajes, con intervención rápida y sin desorden visible.',
    bullets: ['Fugas y goteos', 'Baños y lavamanos', 'Destape de drenajes'],
    icon: Droplets,
    turnaround: 'Urgencias < 24 h',
  },
  {
    id: 'persianas',
    num: '06',
    title: 'Persianas Eléctricas',
    short: 'Persianas eléctricas',
    description:
      'Mantenimiento, ajuste de motor, lubricación y reparación de cortinas metálicas y persianas eléctricas para abrir y cerrar sin contratiempos.',
    bullets: ['Motores y controles', 'Lubricación y ajuste', 'Atención de emergencia'],
    icon: Blinds,
    turnaround: 'Urgencias < 24 h',
  },
]

export interface Specialty extends Quotable {
  image: string
  badge: string
}

export const DIFFERENTIATORS = [
  {
    key: 'presupuesto',
    icon: ClipboardCheck,
    short: 'Evaluación técnica sin costo',
    title: 'Presupuestos personalizados y evaluación técnica sin costo',
    description:
      'Analizamos las necesidades específicas de tu empresa para ofrecerte una cotización exacta y transparente.',
  },
  {
    key: 'emergencias',
    icon: Siren,
    short: 'Atención inmediata ante emergencias',
    title: 'Atención inmediata ante emergencias',
    description:
      'Respuesta rápida y soporte prioritario para resolver fallas críticas en el menor tiempo posible.',
  },
  {
    key: 'continuidad',
    icon: Activity,
    short: 'Continuidad de tu negocio',
    title: 'Asesoría especializada para la continuidad de tu negocio',
    description:
      'Soluciones preventivas y estratégicas diseñadas para evitar interrupciones y mantener tus operaciones siempre activas.',
  },
]

export const PROCESS = [
  { step: '01', title: 'Nos escribes', description: 'Por WhatsApp con fotos o una breve descripción de lo que necesita tu local.' },
  { step: '02', title: 'Presupuesto < 24 h', description: 'Visita técnica si hace falta y cotización detallada por escrito.' },
  { step: '03', title: 'Ejecución sin pausar ventas', description: 'Trabajamos antes de apertura, de noche o por zonas, según tu horario.' },
  { step: '04', title: 'Limpieza y entrega', description: 'Limpieza profunda, revisión contigo y carta de garantía firmada.' },
]

export type Urgency = 'normal' | 'semana' | 'urgente'

export const URGENCY_LABELS: Record<Urgency, string> = {
  normal: 'Planificado',
  semana: 'Esta semana',
  urgente: 'Urgente (24 h)',
}

export const STORE_TYPES = [
  'Boutique / tienda de ropa',
  'Local en centro comercial',
  'Zapatería / accesorios',
  'Joyería / óptica',
  'Cosméticos / farmacia',
  'Restaurante / cafetería',
  'Otro comercio retail',
]

/* ── Imágenes de ambientación (Unsplash) ─────────────────────── */
const u = (id: string, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMAGES = {
  boutique: u('photo-1441986300917-64674bd600d8'),
  racks: u('photo-1567401893414-76b7b1e5a7a5'),
  warmRacks: u('photo-1445205170230-053b83016050'),
  shopper: u('photo-1555529669-e69e7aa0ba9a'),
  interiorDecor: u('photo-1582037928769-181f2644ecb7'),
}

export const SPECIALTIES: Specialty[] = [
  {
    id: 'mobiliario',
    title: 'Reparación de muebles y estanterías',
    short: 'Muebles y estanterías',
    badge: 'También lo hacemos',
    description:
      'Recuperamos el mobiliario de tu local: reparamos muebles, estanterías y exhibidores para que vuelvan a verse y a funcionar como deben.',
    bullets: ['Muebles', 'Estanterías', 'Exhibidores'],
    icon: Hammer,
    image: IMAGES.interiorDecor,
  },
  {
    id: 'diseno-iluminacion',
    title: 'Distribución de iluminación: diseño y material',
    short: 'Diseño de iluminación',
    badge: 'Somos expertos',
    description:
      'Nos encargamos del diseño y del material de iluminación, según el estándar que desees trabajar en tu espacio.',
    bullets: ['Diseño de iluminación', 'Distribución de material', 'Según tu estándar'],
    icon: LampCeiling,
    image: IMAGES.boutique,
  },
]

/** Todo lo que se puede elegir en los formularios de cotización. */
export const QUOTABLES: Quotable[] = [...SERVICES, ...SPECIALTIES]

export interface Testimonial {
  quote: string
  name: string
  role: string
  store: string
  rating: number
  service: string
}

/** Reseñas reales, publicadas con autorización del cliente. */
const REAL_TESTIMONIALS: Testimonial[] = []

/** ⚠️ Reseñas ficticias: solo para ver el diseño en desarrollo, nunca se publican. */
const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Necesitábamos cambiar toda la iluminación antes de la temporada navideña sin cerrar ni un día. Trabajaron dos noches y a las 9 a. m. la tienda estaba impecable, sin una gota de polvo.',
    name: 'Mariana López',
    role: 'Gerente de tienda',
    store: 'Boutique de moda femenina · centro comercial',
    rating: 5,
    service: 'Iluminación',
  },
  {
    quote:
      'Mandé fotos por WhatsApp un martes por la tarde y el miércoles a mediodía ya tenía el presupuesto detallado. Por fin un proveedor que entiende cómo funciona un local en mall.',
    name: 'Carlos Méndez',
    role: 'Propietario',
    store: 'Tienda de calzado · 3 sucursales',
    rating: 5,
    service: 'Pintura & persianas',
  },
  {
    quote:
      'La persiana eléctrica se trabó un sábado. Llegaron en menos de dos horas, la repararon y nos dejaron la garantía por escrito. Ya los tenemos para el mantenimiento trimestral.',
    name: 'Andrea Castillo',
    role: 'Supervisora regional',
    store: 'Cadena de accesorios · 5 locales',
    rating: 5,
    service: 'Persianas eléctricas',
  },
  {
    quote:
      'Instalaron espejos de probador y repisas nuevas en una sola visita. Lo que más valoro: cubrieron toda la mercadería y la dejaron exactamente como estaba.',
    name: 'Javier Rodas',
    role: 'Visual merchandiser',
    store: 'Concept store · zona 14',
    rating: 5,
    service: 'Espejos & montaje',
  },
]

export const TESTIMONIALS =
  import.meta.env.DEV && REAL_TESTIMONIALS.length === 0 ? SAMPLE_TESTIMONIALS : REAL_TESTIMONIALS

export const STATS = [
  { value: 24, prefix: '< ', suffix: ' h', label: 'Presupuesto' },
  { value: 0, prefix: '', suffix: ' %', label: 'Residuos en tienda' },
  { value: 100, prefix: '', suffix: ' %', label: 'Garantía escrita' },
]

export const NAV_LINKS = [
  { href: '#clientes', label: 'Clientes' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#antes-despues', label: 'Antes / Después' },
  { href: '#diferenciadores', label: 'Diferenciadores' },
  { href: '#ticket', label: 'Crear ticket' },
  { href: '#contacto', label: 'Contacto' },
]
