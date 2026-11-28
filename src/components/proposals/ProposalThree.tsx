import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Mail,
  Menu,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react'
import Logo from '../shared/Logo'
import WhatsAppIcon from '../shared/WhatsAppIcon'
import BeforeAfterSlider from '../shared/BeforeAfterSlider'
import QuickQuoteModal from '../shared/QuickQuoteModal'
import AnimatedCounter from '../shared/AnimatedCounter'
import {
  BRAND,
  CASES,
  DIFFERENTIATORS,
  IMAGES,
  NAV_LINKS,
  PROCESS,
  SERVICES,
  STATS,
  STORE_TYPES,
  TESTIMONIALS,
  whatsappUrl,
} from '../../data/content'
import { todayISO, useVisitForm } from '../../hooks/useVisitForm'

/* ══════════════════════════════════════════════════════════════
 * PROPUESTA 3 — Innovadora / Boutique Tech (Dark-Navy Luxury)
 * Bento grid, glassmorphism, bordes luminosos y micro-interacciones.
 * ══════════════════════════════════════════════════════════════ */

const ease = [0.16, 1, 0.3, 1] as const
const inView = (delay = 0) =>
  ({
    initial: { opacity: 0, y: 28, filter: 'blur(6px)' },
    whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.8, ease, delay },
  }) as const

const glass = 'border border-white/10 bg-white/[0.04] backdrop-blur-xl'

/** Tarjeta con "spotlight" que sigue al cursor y borde luminoso. */
function GlowCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(-300)
  const y = useMotionValue(-300)
  const bg = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, rgba(127,162,194,0.16), transparent 60%)`
  const border = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgba(127,162,194,0.9), transparent 70%)`
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
  }
  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(-300)
        y.set(-300)
      }}
      className={`group relative overflow-hidden rounded-3xl ${glass} ${className}`}
    >
      {/* borde luminoso */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: border,
          WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          padding: 1,
        }}
      />
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: bg }} />
      <div className="relative h-full">{children}</div>
    </div>
  )
}

function GlowButton({ children, onClick, href }: { children: ReactNode; onClick?: () => void; href?: string }) {
  const cls =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-sky via-[#a9c3db] to-sky px-7 py-4 font-display font-semibold text-navy shadow-[0_0_40px_rgba(127,162,194,0.45)] transition-shadow hover:shadow-[0_0_60px_rgba(127,162,194,0.7)]'
  const inner = (
    <>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative flex items-center gap-2.5">{children}</span>
    </>
  )
  return href ? (
    <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} href={href} className={cls}>
      {inner}
    </motion.a>
  ) : (
    <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={onClick} className={cls}>
      {inner}
    </motion.button>
  )
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-sky ${glass}`}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-sky" />
      </span>
      {children}
    </span>
  )
}

function Navbar({ onQuote }: { onQuote: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5">
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease }}
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full py-2 pl-4 pr-2 shadow-[0_8px_40px_rgba(0,0,0,0.35)] ${glass} !bg-[#0b1726]/70`}
      >
        <a href="#top" aria-label="Inicio">
          <Logo size={34} mark="#FFFFFF" glyph="#0A2A48" text="#FFFFFF" tagline="#7FA2C2" />
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onQuote}
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-[0_0_24px_rgba(127,162,194,0.5)]"
          >
            <WhatsAppIcon size={17} /> <span className="hidden sm:inline">Cotizar</span>
          </motion.button>
          <button onClick={() => setOpen((o) => !o)} className="rounded-full p-2.5 text-white lg:hidden" aria-label="Menú" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className={`mx-auto mt-2 max-w-6xl rounded-3xl p-2 lg:hidden ${glass} !bg-[#0b1726]/90`}
          >
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-white/85 hover:bg-white/10">
                {l.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero({ onQuote }: { onQuote: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const mx = useMotionValue(50)
  const my = useMotionValue(40)
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mx}% ${my}%, rgba(59,98,133,0.45), transparent 60%)`
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const words = ['Tu', 'boutique,', 'siempre', 'lista', 'para', 'brillar.']

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 100)
        my.set(((e.clientY - r.top) / r.height) * 100)
      }}
      className="noise relative overflow-hidden pb-16 pt-32 sm:pt-40"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(59,98,133,0.55),transparent)] blur-2xl" />

      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Eyebrow>Mantenimiento premium para retail · disponible esta semana</Eyebrow>
        </motion.div>
        <h1 className="mx-auto mt-7 max-w-4xl font-display text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.03em] text-white sm:text-7xl lg:text-[5.5rem]">
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.08 }}
              className={`mr-[0.22em] inline-block ${i >= 3 ? 'bg-gradient-to-r from-sky via-white to-sky bg-clip-text text-transparent' : ''}`}
            >
              {w}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mx-auto mt-7 max-w-2xl text-lg text-white/65 sm:text-xl"
        >
          Pintura, iluminación, electricidad y climatización para locales comerciales — ejecutado de noche, entregado
          impecable por la mañana.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05 }}
          className="mt-7 flex flex-wrap justify-center gap-2"
        >
          {[
            { icon: Clock, t: 'Presupuesto < 24 h' },
            { icon: Sparkles, t: 'Limpieza impecable' },
            { icon: ShieldCheck, t: 'Garantía por escrito' },
          ].map(({ icon: Icon, t }) => (
            <span key={t} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/85 ${glass}`}>
              <Icon size={15} className="text-sky" /> {t}
            </span>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <GlowButton onClick={onQuote}>
            <WhatsAppIcon size={20} /> Cotizar por WhatsApp
          </GlowButton>
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#contacto"
            className={`inline-flex items-center gap-2 rounded-full px-7 py-4 font-display font-medium text-white transition hover:bg-white/10 ${glass}`}
          >
            <CalendarCheck size={19} /> Agendar visita técnica
          </motion.a>
        </motion.div>
      </div>

      {/* Visual bento del hero */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 1.1, ease }}
        className="relative mx-auto mt-16 grid max-w-6xl grid-cols-6 gap-3 px-4 sm:px-6"
      >
        <div className="relative col-span-6 h-[300px] overflow-hidden rounded-3xl border border-white/10 sm:h-[420px] md:col-span-4">
          <motion.img style={{ y: imgY }} src={IMAGES.warmRacks} alt="Boutique iluminada" className="absolute inset-0 h-[120%] w-full -translate-y-[10%] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111924] via-transparent to-transparent" />
          <div className={`absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl p-4 ${glass} !bg-black/30`}>
            <div className="text-left">
              <p className="text-xs text-sky">Proyecto en curso · muestra</p>
              <p className="font-display font-semibold text-white">Re-iluminación boutique · 2 noches</p>
            </div>
            <div className="hidden items-center gap-1 sm:flex">
              {[0, 1, 2, 3].map((i) => (
                <motion.span
                  key={i}
                  className="h-6 w-1.5 rounded-full bg-sky"
                  animate={{ scaleY: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="col-span-6 grid grid-cols-2 gap-3 md:col-span-2 md:grid-cols-1">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className={`flex flex-col justify-between rounded-3xl p-5 text-left ${glass} bg-gradient-to-br from-steel/40 to-transparent`}
          >
            <Clock className="text-sky" />
            <div>
              <p className="mt-6 font-display text-4xl font-semibold text-white">
                <AnimatedCounter value={24} prefix="<" suffix="h" />
              </p>
              <p className="text-sm text-white/60">Presupuesto detallado</p>
            </div>
          </motion.div>
          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            <img src={IMAGES.shopper} alt="Cliente comprando en boutique" className="absolute inset-0 h-full w-full object-cover opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 to-transparent" />
            <div className="relative flex h-full min-h-[150px] flex-col justify-end p-5 text-left">
              <p className="font-display text-lg font-semibold text-white">0 horas cerradas</p>
              <p className="text-sm text-white/60">Tu tienda sigue vendiendo</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function Stats() {
  return (
    <section className="relative px-4 py-10 sm:px-6">
      <div className={`mx-auto grid max-w-6xl grid-cols-2 divide-white/10 rounded-3xl md:grid-cols-4 md:divide-x ${glass}`}>
        {STATS.map((s, i) => (
          <motion.div key={s.label} {...inView(i * 0.08)} className="p-6 text-center sm:p-8">
            <p className="font-display text-4xl font-semibold text-white sm:text-5xl">
              <AnimatedCounter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm text-white/55">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <motion.div {...inView()} className="mx-auto max-w-3xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 font-display text-4xl font-semibold tracking-[-0.02em] text-white sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-white/60">{sub}</p>}
    </motion.div>
  )
}

const BENTO_LAYOUT = [
  'md:col-span-2 md:row-span-2', // pintura (grande, con imagen)
  'md:col-span-2', // iluminación
  'md:col-span-1', // espejos
  'md:col-span-1', // aire
  'md:col-span-2', // plomería
  'md:col-span-2', // persianas
]

function Services() {
  return (
    <section id="servicios" className="relative scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead
        eyebrow="Servicios especializados"
        title={
          <>
            Seis especialidades. <span className="text-sky">Un estándar.</span>
          </>
        }
        sub="Pasa el cursor sobre cada servicio para ver el detalle."
      />
      <div className="mx-auto mt-16 grid max-w-6xl auto-rows-[minmax(200px,auto)] gap-3 md:grid-cols-4">
        {SERVICES.map((s, i) => {
          const Icon = s.icon
          const big = i === 0
          return (
            <motion.div key={s.id} {...inView(i * 0.06)} className={BENTO_LAYOUT[i]}>
              <GlowCard className="h-full">
                {big && (
                  <>
                    <img src={IMAGES.racks} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40 transition duration-700 group-hover:scale-105 group-hover:opacity-55" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1726] via-[#0b1726]/60 to-transparent" />
                  </>
                )}
                <div className={`relative flex h-full flex-col p-6 sm:p-7 ${big ? 'justify-end min-h-[360px]' : ''}`}>
                  <div className={`flex items-start justify-between ${big ? 'mb-auto' : ''}`}>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky/30 bg-gradient-to-br from-steel/50 to-navy text-sky shadow-[0_0_24px_rgba(127,162,194,0.25)]">
                      <Icon size={22} />
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/60">{s.turnaround}</span>
                  </div>
                  <h3 className={`mt-6 font-display font-semibold text-white ${big ? 'text-3xl' : 'text-xl'}`}>{s.title}</h3>
                  <p className={`mt-2 text-white/60 ${big ? 'max-w-md' : 'text-sm'}`}>{s.description}</p>
                  <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr] max-md:grid-rows-[1fr]">
                    <ul className="flex flex-wrap gap-1.5 overflow-hidden pt-0 transition-all group-hover:pt-4 max-md:pt-4">
                      {s.bullets.map((b) => (
                        <li key={b} className="rounded-full bg-sky/10 px-2.5 py-1 text-xs text-sky">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={whatsappUrl(`Hola ARQ & Co, quiero cotizar: ${s.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-white/80 transition hover:text-white"
                  >
                    Cotizar <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </GlowCard>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

function BeforeAfter() {
  const [idx, setIdx] = useState(0)
  const c = CASES[idx]
  return (
    <section id="antes-despues" className="relative scroll-mt-24 overflow-hidden px-4 py-24 sm:px-6 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-steel/30 blur-[120px]" />
      <SectionHead
        eyebrow="Antes / Después"
        title={
          <>
            Desliza y mira la <span className="bg-gradient-to-r from-sky to-white bg-clip-text text-transparent">transformación</span>
          </>
        }
      />
      <div className="relative mx-auto mt-10 flex max-w-6xl flex-wrap justify-center gap-2">
        {CASES.map((cs, i) => (
          <button
            key={cs.id}
            onClick={() => setIdx(i)}
            className={`relative rounded-full px-4 py-2 text-sm transition ${i === idx ? 'text-navy' : 'text-white/70 hover:text-white'}`}
          >
            {i === idx && <motion.span layoutId="case-pill" className="absolute inset-0 rounded-full bg-sky shadow-[0_0_24px_rgba(127,162,194,0.6)]" />}
            <span className="relative">{cs.title.split(' · ')[0]}</span>
          </button>
        ))}
      </div>
      <motion.div {...inView()} className="relative mx-auto mt-8 grid max-w-6xl gap-3 lg:grid-cols-[1fr_300px]">
        <div className="rounded-[28px] border border-sky/25 p-1.5 shadow-[0_0_80px_rgba(59,98,133,0.35)]">
          <BeforeAfterSlider image={c.image} alt={c.title} variant="dark" introSweep aspect="aspect-[4/3] sm:aspect-[16/10]" />
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={c.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease }}
            className={`flex flex-col rounded-3xl p-6 ${glass}`}
          >
            <p className="text-xs text-sky">{c.location}</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-white">{c.title}</h3>
            <ul className="mt-5 space-y-2.5">
              {c.scope.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-white/75">
                  <CheckCircle2 size={16} className="text-sky" /> {s}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-6">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs text-white/50">Ejecución</p>
                <p className="font-display font-semibold text-white">{c.duration}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

function Guarantees() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const icons = [Clock, Sparkles, ShieldCheck]
  const nums = [
    { v: 24, p: '<', s: 'h' },
    { v: 0, p: '', s: '' },
    { v: 100, p: '', s: '%' },
  ]
  return (
    <section id="garantias" className="relative scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32">
      <SectionHead eyebrow="Por qué ARQ & Co" title="Garantías que firmamos" sub="Diseñado para gerentes que no tienen tiempo para supervisar obras." />
      <div className="mx-auto mt-16 grid max-w-6xl gap-3 md:grid-cols-3">
        {DIFFERENTIATORS.map((d, i) => {
          const Icon = icons[i]
          return (
            <motion.div key={d.key} {...inView(i * 0.1)}>
              <GlowCard className="h-full p-7">
                <div className="flex items-center justify-between">
                  <Icon className="text-sky" />
                  <span className="text-xs text-white/40">0{i + 1}</span>
                </div>
                <p className="mt-10 font-display text-6xl font-semibold tracking-tight text-white">
                  <AnimatedCounter value={nums[i].v} prefix={nums[i].p} suffix={nums[i].s} />
                  {i === 1 && <span className="ml-2 text-2xl text-sky">residuos</span>}
                </p>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{d.description}</p>
              </GlowCard>
            </motion.div>
          )
        })}
      </div>

      <div ref={ref} className="relative mx-auto mt-20 max-w-6xl">
        <div className="absolute left-0 right-0 top-[22px] hidden h-px bg-white/10 md:block" />
        <motion.div style={{ scaleX: progress }} className="absolute left-0 right-0 top-[22px] hidden h-px origin-left bg-gradient-to-r from-sky to-white shadow-[0_0_12px_rgba(127,162,194,0.9)] md:block" />
        <ol className="grid gap-8 md:grid-cols-4">
          {PROCESS.map((p, i) => (
            <motion.li key={p.step} {...inView(i * 0.12)} className="relative">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-sky/50 bg-[#0d1d30] font-display text-sm font-semibold text-sky shadow-[0_0_20px_rgba(127,162,194,0.35)]">
                {p.step}
              </span>
              <h4 className="mt-4 font-display font-semibold text-white">{p.title}</h4>
              <p className="mt-1 text-sm text-white/55">{p.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Testimonials() {
  // ⚠️ DATOS DE MUESTRA: TESTIMONIALS en src/data/content.ts — reemplazar por reseñas reales.
  const row = [...TESTIMONIALS, ...TESTIMONIALS]
  return (
    <section id="testimonios" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div className="px-4 sm:px-6">
        <SectionHead eyebrow="Clientes" title="Lo que dicen los gerentes de tienda" />
      </div>
      <div className="group relative mt-14 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max gap-3 [animation:marquee_45s_linear_infinite] group-hover:[animation-play-state:paused]">
          {row.map((t, i) => (
            <figure key={i} data-sample="true" className={`w-[320px] shrink-0 rounded-3xl p-6 sm:w-[380px] ${glass}`}>
              <div className="flex gap-0.5 text-sky">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star key={k} size={14} fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-4 text-[15px] leading-relaxed text-white/80">“{t.quote}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky to-steel text-sm font-bold text-navy">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{t.name}</span>
                  <span className="block text-xs text-white/50">
                    {t.role} · {t.store}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @media (prefers-reduced-motion: reduce) { [class*="animation:marquee"] { animation: none !important } }`}</style>
    </section>
  )
}

function Contact({ onQuote }: { onQuote: () => void }) {
  const f = useVisitForm()
  const input = (err?: string) =>
    `mt-1.5 w-full rounded-2xl border bg-white/5 px-4 py-3.5 text-white outline-none transition placeholder:text-white/30 focus:border-sky focus:bg-white/10 focus:shadow-[0_0_0_4px_rgba(127,162,194,0.15)] ${
      err ? 'border-red-400/70' : 'border-white/10'
    }`
  return (
    <section id="contacto" className="relative scroll-mt-24 px-4 py-24 sm:px-6 sm:py-32">
      <motion.div
        {...inView()}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] border border-sky/25 bg-[radial-gradient(ellipse_at_top_left,#3B6285_0%,#0A2A48_45%,#111924_100%)] p-6 shadow-[0_0_120px_rgba(59,98,133,0.35)] sm:p-12"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky/30 blur-[100px]" />
        <div className="relative grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Visita técnica de evaluación</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Agenda hoy. <br />
              <span className="text-sky">Presupuesto mañana.</span>
            </h2>
            <p className="mt-5 max-w-md text-white/65">
              Cuéntanos qué necesita tu local y coordinamos una visita técnica en el horario que menos afecte tus ventas.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <GlowButton onClick={onQuote}>
                <WhatsAppIcon size={20} /> WhatsApp directo
              </GlowButton>
              <a href={`mailto:${BRAND.email}`} className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm text-white/85 transition hover:bg-white/10 ${glass}`}>
                <Mail size={17} /> {BRAND.email}
              </a>
            </div>
          </div>

          <div className={`rounded-3xl p-6 sm:p-8 ${glass} !bg-black/25`}>
            <AnimatePresence mode="wait">
              {f.submitted ? (
                <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-sky text-navy shadow-[0_0_40px_rgba(127,162,194,0.7)]"
                  >
                    <CheckCircle2 size={32} />
                  </motion.span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-white">¡Listo, {f.data.name.split(' ')[0]}!</h3>
                  <p className="mt-2 text-white/60">Abrimos WhatsApp con tu solicitud.</p>
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    <a href={f.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy">
                      Reabrir WhatsApp
                    </a>
                    <a href={f.mailto} className={`rounded-full px-5 py-2.5 text-sm text-white ${glass}`}>
                      Enviar por correo
                    </a>
                  </div>
                  <button onClick={f.reset} className="mt-5 text-sm text-sky underline">
                    Nueva solicitud
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={f.onSubmit} noValidate className="space-y-4" exit={{ opacity: 0 }}>
                  <label className="block">
                    <span className="text-sm text-white/70">Nombre</span>
                    <input className={input(f.errors.name)} placeholder="Tu nombre" value={f.data.name} onChange={(e) => f.set('name')(e.target.value)} />
                    {f.errors.name && <span className="mt-1 block text-xs text-red-300">{f.errors.name}</span>}
                  </label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-sm text-white/70">Tipo de local</span>
                      <select className={`${input(f.errors.storeType)} [&>option]:bg-navy`} value={f.data.storeType} onChange={(e) => f.set('storeType')(e.target.value)}>
                        <option value="">Seleccionar…</option>
                        {STORE_TYPES.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                      {f.errors.storeType && <span className="mt-1 block text-xs text-red-300">{f.errors.storeType}</span>}
                    </label>
                    <label className="block">
                      <span className="text-sm text-white/70">Servicio</span>
                      <select className={`${input(f.errors.service)} [&>option]:bg-navy`} value={f.data.service} onChange={(e) => f.set('service')(e.target.value)}>
                        <option value="">Seleccionar…</option>
                        {SERVICES.map((s) => (
                          <option key={s.id}>{s.title}</option>
                        ))}
                        <option>Varios</option>
                      </select>
                      {f.errors.service && <span className="mt-1 block text-xs text-red-300">{f.errors.service}</span>}
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-sm text-white/70">Fecha preferida</span>
                    <input type="date" min={todayISO()} className={`dark-date ${input(f.errors.date)}`} value={f.data.date} onChange={(e) => f.set('date')(e.target.value)} />
                    {f.errors.date && <span className="mt-1 block text-xs text-red-300">{f.errors.date}</span>}
                  </label>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 font-display font-semibold text-navy shadow-[0_0_30px_rgba(127,162,194,0.4)]"
                  >
                    Agendar visita técnica <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 pb-28 pt-12 sm:px-6 sm:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo size={40} mark="#FFFFFF" glyph="#0A2A48" text="#FFFFFF" tagline="#7FA2C2" />
          <p className="mt-4 max-w-xs text-sm text-white/45">Mantenimiento y adecuaciones estéticas para locales comerciales. {BRAND.city}.</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/55">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white">
              {l.label}
            </a>
          ))}
        </div>
        <div className="text-sm text-white/55">
          <a href={`mailto:${BRAND.email}`} className="block hover:text-white">
            {BRAND.email}
          </a>
          <span className="block">WhatsApp {BRAND.phoneDisplay}</span>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs text-white/30">© {new Date().getFullYear()} {BRAND.name}</p>
    </footer>
  )
}

export default function ProposalThree() {
  const [quoteOpen, setQuoteOpen] = useState(false)
  const openQuote = () => setQuoteOpen(true)
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  return (
    <div className="relative min-h-screen bg-[#111924] font-sans text-white">
      <motion.div style={{ scaleX: bar }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-steel via-sky to-white" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,#0A2A48_0%,#111924_55%)]" />
      <div className="relative">
        <Navbar onQuote={openQuote} />
        <main>
          <Hero onQuote={openQuote} />
          <Stats />
          <Services />
          <BeforeAfter />
          <Guarantees />
          <Testimonials />
          <Contact onQuote={openQuote} />
        </main>
        <Footer />
      </div>
      <motion.button
        onClick={openQuote}
        aria-label="Cotizar por WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.6, type: 'spring' }}
        whileHover={{ scale: 1.08 }}
        className="fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky to-steel text-navy shadow-[0_0_40px_rgba(127,162,194,0.6)] sm:bottom-6 sm:right-6"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-sky/40 [animation-duration:2.5s]" />
        <WhatsAppIcon size={26} className="relative" />
      </motion.button>
      <QuickQuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} variant="dark" />
    </div>
  )
}
