import {
  AirVent,
  Blinds,
  Droplets,
  Frame,
  Lightbulb,
  PaintRoller,
  type LucideIcon,
} from 'lucide-react'

/* ──────────────────────────────────────────────────────────────
 * Datos de negocio — reemplazar con información real cuando esté lista.
 * ────────────────────────────────────────────────────────────── */

export const BRAND = {
  name: 'Servicios Integrales ARQ & Co',
  short: 'ARQ & Co',
  email: 'servicios.arqco@gmail.com',
  whatsappNumber: '50200000000', // TODO: número real (formato internacional sin "+")
  phoneDisplay: '+502 0000 0000',
  city: 'Ciudad de Guatemala',
  hours: 'Lun – Sáb · 7:00 – 20:00 · Trabajos nocturnos bajo agenda',
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export const DEFAULT_WA_MESSAGE =
  'Hola ARQ & Co 👋, quiero cotizar un trabajo de mantenimiento para mi local comercial.'

export type ServiceId = 'pintura' | 'iluminacion' | 'espejos' | 'aire' | 'plomeria' | 'persianas'

export interface Service {
  id: ServiceId
  num: string
  title: string
  short: string
  description: string
  bullets: string[]
  icon: LucideIcon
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

export const DIFFERENTIATORS = [
  {
    key: 'presupuesto',
    stat: '< 24 h',
    title: 'Presupuesto en menos de 24 horas',
    description:
      'Nos envías fotos o agendamos visita y recibes una cotización detallada, por partidas, antes de que termine el día siguiente.',
  },
  {
    key: 'limpieza',
    stat: '0 residuos',
    title: 'Limpieza impecable al finalizar',
    description:
      'Protegemos mercadería y pisos, y entregamos tu tienda lista para abrir: cero polvo, cero manchas, cero residuos.',
  },
  {
    key: 'garantia',
    stat: '100 %',
    title: 'Garantía por escrito',
    description:
      'Cada trabajo incluye una carta de garantía firmada con alcance, tiempo de cobertura y contacto directo del responsable.',
  },
] as const

export const PROCESS = [
  { step: '01', title: 'Nos escribes', description: 'Por WhatsApp con fotos o una breve descripción de lo que necesita tu local.' },
  { step: '02', title: 'Presupuesto < 24 h', description: 'Visita técnica si hace falta y cotización detallada por escrito.' },
  { step: '03', title: 'Ejecución sin pausar ventas', description: 'Trabajamos antes de apertura, de noche o por zonas, según tu horario.' },
  { step: '04', title: 'Limpieza y entrega', description: 'Limpieza profunda, revisión contigo y carta de garantía firmada.' },
]

export const STORE_TYPES = [
  'Boutique / tienda de ropa',
  'Local en centro comercial',
  'Zapatería / accesorios',
  'Joyería / óptica',
  'Cosméticos / farmacia',
  'Restaurante / cafetería',
  'Otro comercio retail',
]

/* ──────────────────────────────────────────────────────────────
 * Imágenes (Unsplash). El "antes" se simula aplicando filtros CSS
 * sobre la misma foto: iluminación apagada, tonos amarillentos y opacos.
 * ────────────────────────────────────────────────────────────── */
const u = (id: string, w = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMAGES = {
  boutique: u('photo-1441986300917-64674bd600d8'),
  racks: u('photo-1567401893414-76b7b1e5a7a5'),
  warmRacks: u('photo-1445205170230-053b83016050'),
  shopper: u('photo-1555529669-e69e7aa0ba9a'),
  storefront: u('photo-1528698827591-e19ccd7bc23d'),
  interiorDecor: u('photo-1582037928769-181f2644ecb7'),
  cleaning: u('photo-1581578731548-c64695cc6952', 1200),
  bags: u('photo-1534452203293-494d7ddbf7e0', 1200),
}

export const BEFORE_FILTER = 'grayscale(0.55) sepia(0.35) brightness(0.52) contrast(0.85) saturate(0.7)'
export const AFTER_FILTER = 'brightness(1.06) contrast(1.06) saturate(1.08)'

export interface TransformationCase {
  id: string
  title: string
  location: string
  scope: string[]
  duration: string
  image: string
}

export const CASES: TransformationCase[] = [
  {
    id: 'boutique-iluminacion',
    title: 'Boutique de moda · Iluminación de exhibición',
    location: 'Local en centro comercial, zona 10',
    scope: ['Rieles LED 3000K', 'Pintura de muros', 'Limpieza post-obra'],
    duration: '2 noches · 0 horas cerradas',
    image: IMAGES.boutique,
  },
  {
    id: 'tienda-pintura',
    title: 'Tienda de ropa · Pintura y exhibidores',
    location: 'Local a pie de calle, zona 4',
    scope: ['Repintado completo', 'Repisas y colgadores', 'Spots dirigidos'],
    duration: '3 noches · tienda abierta',
    image: IMAGES.racks,
  },
  {
    id: 'fachada-vitrina',
    title: 'Concept store · Vitrina y fachada',
    location: 'Local comercial, Antigua Guatemala',
    scope: ['Iluminación de vitrina', 'Pintura de marcos', 'Persiana eléctrica'],
    duration: '1 día · antes de apertura',
    image: IMAGES.storefront,
  },
]

/* ──────────────────────────────────────────────────────────────
 * ⚠️ DATOS DE MUESTRA — Testimonios placeholder.
 * Reemplazar por reseñas reales (con autorización del cliente) antes de publicar.
 * ────────────────────────────────────────────────────────────── */
export interface Testimonial {
  quote: string
  name: string
  role: string
  store: string
  rating: number
  service: string
  sample: true
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Necesitábamos cambiar toda la iluminación antes de la temporada navideña sin cerrar ni un día. Trabajaron dos noches y a las 9 a. m. la tienda estaba impecable, sin una gota de polvo.',
    name: 'Mariana López',
    role: 'Gerente de tienda',
    store: 'Boutique de moda femenina · centro comercial',
    rating: 5,
    service: 'Iluminación',
    sample: true,
  },
  {
    quote:
      'Mandé fotos por WhatsApp un martes por la tarde y el miércoles a mediodía ya tenía el presupuesto detallado. Por fin un proveedor que entiende cómo funciona un local en mall.',
    name: 'Carlos Méndez',
    role: 'Propietario',
    store: 'Tienda de calzado · 3 sucursales',
    rating: 5,
    service: 'Pintura & persianas',
    sample: true,
  },
  {
    quote:
      'La persiana eléctrica se trabó un sábado. Llegaron en menos de dos horas, la repararon y nos dejaron la garantía por escrito. Ya los tenemos para el mantenimiento trimestral.',
    name: 'Andrea Castillo',
    role: 'Supervisora regional',
    store: 'Cadena de accesorios · 5 locales',
    rating: 5,
    service: 'Persianas eléctricas',
    sample: true,
  },
  {
    quote:
      'Instalaron espejos de probador y repisas nuevas en una sola visita. Lo que más valoro: cubrieron toda la mercadería y la dejaron exactamente como estaba.',
    name: 'Javier Rodas',
    role: 'Visual merchandiser',
    store: 'Concept store · zona 14',
    rating: 5,
    service: 'Espejos & montaje',
    sample: true,
  },
]

export const STATS = [
  { value: 24, suffix: 'h', prefix: '<', label: 'para recibir tu presupuesto' },
  { value: 180, suffix: '+', prefix: '', label: 'locales atendidos (dato de muestra)' },
  { value: 100, suffix: '%', prefix: '', label: 'trabajos con garantía escrita' },
  { value: 0, suffix: '', prefix: '', label: 'horas de cierre en la mayoría de proyectos' },
]

export const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#antes-despues', label: 'Antes / Después' },
  { href: '#garantias', label: 'Garantías' },
  { href: '#testimonios', label: 'Clientes' },
  { href: '#contacto', label: 'Contacto' },
]
