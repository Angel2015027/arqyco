import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react'
import Logo from '../shared/Logo'
import WhatsAppIcon from '../shared/WhatsAppIcon'
import BeforeAfterSlider from '../shared/BeforeAfterSlider'
import {
  BRAND,
  CASES,
  DEFAULT_WA_MESSAGE,
  DIFFERENTIATORS,
  NAV_LINKS,
  PROCESS,
  SERVICES,
  STORE_TYPES,
  TESTIMONIALS,
  whatsappUrl,
} from '../../data/content'
import { URGENCY_LABELS, useQuoteBuilder, type Urgency } from '../../hooks/useQuoteBuilder'
import { todayISO, useVisitForm } from '../../hooks/useVisitForm'

/* ══════════════════════════════════════════════════════════════
 * PROPUESTA 1 — Benchmark de mercado / Alta conversión
 * Fondo claro, jerarquía directa, CTA siempre visible.
 * ══════════════════════════════════════════════════════════════ */

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.5, ease: 'easeOut' },
} as const

function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-steel">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-charcoal/70">{sub}</p>}
    </motion.div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-sky/25 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6">
        <a href="#top" aria-label="Inicio">
          <Logo size={38} />
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-charcoal/75 transition hover:text-navy">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#contacto"
            className="hidden rounded-lg px-4 py-2.5 text-sm font-semibold text-navy transition hover:bg-ice md:inline-flex"
          >
            Agendar visita
          </a>
          <a
            href={whatsappUrl(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-steel"
          >
            <WhatsAppIcon size={18} /> <span className="hidden sm:inline">Cotizar por WhatsApp</span>
            <span className="sm:hidden">Cotizar</span>
          </a>
          <button
            className="rounded-lg p-2 text-navy lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Abrir menú"
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-sky/25 bg-white px-4 py-3 lg:hidden">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 font-medium text-charcoal hover:bg-ice"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

function ExpressQuoteCard() {
  const q = useQuoteBuilder(['iluminacion'])
  return (
    <div className="relative">
      <div className="absolute -inset-3 -z-10 rounded-[28px] bg-gradient-to-br from-sky/40 via-ice to-white blur-sm" />
      <div className="rounded-3xl border border-sky/40 bg-white p-5 shadow-xl shadow-navy/10 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-ice px-2.5 py-1 text-xs font-semibold text-steel">
              <Zap size={13} /> Cotización Exprés
            </p>
            <h3 className="mt-3 text-xl font-bold text-navy">Arma tu solicitud en 20 segundos</h3>
          </div>
          <span className="hidden shrink-0 rounded-xl bg-navy px-3 py-2 text-center text-white sm:block">
            <span className="block text-lg font-extrabold leading-none">&lt;24h</span>
            <span className="text-[10px] uppercase tracking-wide text-sky">respuesta</span>
          </span>
        </div>

        <p className="mt-5 text-sm font-semibold text-charcoal">1. ¿Qué servicio necesitas?</p>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {SERVICES.map((s) => {
            const on = q.selected.includes(s.id)
            const Icon = s.icon
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => q.toggle(s.id)}
                aria-pressed={on}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition sm:text-[13px] ${
                  on
                    ? 'border-navy bg-navy text-white shadow-md shadow-navy/20'
                    : 'border-sky/50 bg-white text-charcoal hover:border-steel hover:bg-ice'
                }`}
              >
                <Icon size={16} className="shrink-0" />
                <span className="leading-tight">{s.short}</span>
              </button>
            )
          })}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold text-charcoal">2. Tipo de local</span>
            <select
              value={q.storeType}
              onChange={(e) => q.setStoreType(e.target.value)}
              className="mt-2 w-full rounded-xl border border-sky/50 bg-white px-3 py-2.5 text-sm text-charcoal outline-none focus:border-navy focus:ring-2 focus:ring-sky/40"
            >
              <option value="">Seleccionar…</option>
              {STORE_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <div>
            <span className="text-sm font-semibold text-charcoal">3. Prioridad</span>
            <div className="mt-2 grid grid-cols-3 gap-1 rounded-xl bg-ice p-1">
              {(Object.keys(URGENCY_LABELS) as Urgency[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => q.setUrgency(u)}
                  className={`rounded-lg px-1 py-2 text-[11px] font-semibold transition ${
                    q.urgency === u ? 'bg-white text-navy shadow-sm' : 'text-charcoal/60 hover:text-navy'
                  }`}
                >
                  {URGENCY_LABELS[u].replace(' (24 h)', '')}
                </button>
              ))}
            </div>
          </div>
        </div>

        <a
          href={q.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-4 font-semibold text-white shadow-lg shadow-navy/25 transition hover:bg-steel"
        >
          <WhatsAppIcon size={20} />
          Enviar solicitud por WhatsApp
          <ArrowRight size={18} className="transition group-hover:translate-x-1" />
        </a>
        <p className="mt-3 text-center text-xs text-charcoal/55">
          {q.selected.length
            ? `${q.selected.length} servicio${q.selected.length > 1 ? 's' : ''} seleccionado${q.selected.length > 1 ? 's' : ''} · el mensaje se arma automáticamente`
            : 'Selecciona al menos un servicio o escríbenos directamente'}
        </p>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ice">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-sky/25 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="inline-flex items-center gap-2 rounded-full border border-sky/50 bg-white px-3 py-1.5 text-xs font-semibold text-steel">
            <span className="h-2 w-2 rounded-full bg-steel" /> Mantenimiento para boutiques y retail
          </p>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-navy sm:text-5xl xl:text-6xl">
            Tu tienda impecable, <span className="text-steel">sin cerrar un solo día.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-charcoal/75">
            Pintura, iluminación, electricidad, aire acondicionado y más para locales comerciales. Trabajamos fuera de
            horario y te entregamos el local listo para vender.
          </p>
          <ul className="mt-6 space-y-2.5">
            {DIFFERENTIATORS.map((d) => (
              <li key={d.key} className="flex items-center gap-3 text-charcoal">
                <CheckCircle2 size={20} className="shrink-0 text-steel" />
                <span className="font-medium">{d.title}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-6 py-4 font-semibold text-white shadow-lg shadow-navy/25 transition hover:-translate-y-0.5 hover:bg-steel"
            >
              <WhatsAppIcon size={20} /> Cotizar por WhatsApp
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-navy/15 bg-white px-6 py-4 font-semibold text-navy transition hover:border-navy"
            >
              <CalendarCheck size={20} /> Agendar visita técnica
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              { icon: Clock, label: 'Respuesta < 24h' },
              { icon: ShieldCheck, label: 'Garantía escrita' },
              { icon: Sparkles, label: 'Cero residuos' },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-lg border border-sky/40 bg-white px-3 py-2 text-sm font-semibold text-navy"
              >
                <Icon size={16} className="text-steel" /> {label}
              </span>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
          <ExpressQuoteCard />
        </motion.div>
      </div>
      <div className="border-y border-sky/25 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-5 text-sm font-semibold text-charcoal/50 sm:px-6">
          <span className="text-xs uppercase tracking-widest text-steel">Atendemos</span>
          {['Boutiques', 'Locales en centros comerciales', 'Zapaterías', 'Joyerías', 'Ópticas', 'Cosméticos'].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="servicios" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Servicios especializados"
          title="Todo lo que tu local necesita, con un solo proveedor"
          sub="Un equipo técnico que entiende el retail: discreto, puntual y obsesionado con dejar tu tienda mejor que como la encontró."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.article
                key={s.id}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.05 }}
                className="group flex flex-col rounded-2xl border border-sky/40 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-navy hover:shadow-xl hover:shadow-navy/10"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ice text-navy transition group-hover:bg-navy group-hover:text-white">
                    <Icon size={24} />
                  </span>
                  <span className="rounded-full bg-ice px-2.5 py-1 text-xs font-semibold text-steel">{s.turnaround}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-navy">{s.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-charcoal/70">{s.description}</p>
                <ul className="mt-4 space-y-1.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-charcoal/80">
                      <Check size={15} className="text-steel" /> {b}
                    </li>
                  ))}
                </ul>
                <a
                  href={whatsappUrl(`Hola ARQ & Co, quiero cotizar: ${s.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-steel transition group-hover:text-navy"
                >
                  Cotizar este servicio <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function BeforeAfter() {
  const [idx, setIdx] = useState(0)
  const c = CASES[idx]
  return (
    <section id="antes-despues" className="scroll-mt-20 bg-ice py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Antes y después"
          title="La diferencia se nota desde la vitrina"
          sub="Desliza la barra para ver cómo una buena iluminación y acabados limpios transforman la experiencia de compra."
        />
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
          <motion.div {...fadeUp}>
            <BeforeAfterSlider image={c.image} alt={c.title} variant="light" className="shadow-2xl shadow-navy/15" />
          </motion.div>
          <motion.div {...fadeUp} className="rounded-2xl border border-sky/40 bg-white p-6">
            <div className="flex flex-wrap gap-2">
              {CASES.map((cs, i) => (
                <button
                  key={cs.id}
                  onClick={() => setIdx(i)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                    i === idx ? 'bg-navy text-white' : 'bg-ice text-charcoal/70 hover:text-navy'
                  }`}
                >
                  Caso {i + 1}
                </button>
              ))}
            </div>
            <h3 className="mt-5 text-xl font-bold text-navy">{c.title}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-charcoal/60">
              <MapPin size={14} /> {c.location}
            </p>
            <p className="mt-5 text-sm font-semibold text-charcoal">Alcance del trabajo</p>
            <ul className="mt-2 space-y-2">
              {c.scope.map((s) => (
                <li key={s} className="flex items-center gap-2 text-charcoal/80">
                  <CheckCircle2 size={17} className="text-steel" /> {s}
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl bg-ice p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-steel">Tiempo de ejecución</p>
              <p className="mt-1 font-bold text-navy">{c.duration}</p>
            </div>
            <a
              href={whatsappUrl(`Hola ARQ & Co, vi el caso "${c.title}" y quiero algo similar para mi local.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-navy px-4 py-3 font-semibold text-white transition hover:bg-steel"
            >
              <WhatsAppIcon size={18} /> Quiero un resultado así
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Guarantees() {
  const icons = [Clock, Sparkles, ShieldCheck]
  return (
    <section id="garantias" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Por qué ARQ & Co"
          title="Tres compromisos que firmamos en cada trabajo"
          sub="Sabemos que cada hora de tienda cerrada o con desorden es venta perdida."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {DIFFERENTIATORS.map((d, i) => {
            const Icon = icons[i]
            return (
              <motion.div
                key={d.key}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                className={`rounded-2xl p-7 ${i === 1 ? 'bg-navy text-white' : 'border border-sky/40 bg-ice'}`}
              >
                <Icon size={30} className={i === 1 ? 'text-sky' : 'text-steel'} />
                <p className={`mt-6 text-4xl font-extrabold ${i === 1 ? 'text-white' : 'text-navy'}`}>{d.stat}</p>
                <h3 className={`mt-2 text-lg font-bold ${i === 1 ? 'text-white' : 'text-navy'}`}>{d.title}</h3>
                <p className={`mt-3 leading-relaxed ${i === 1 ? 'text-white/75' : 'text-charcoal/70'}`}>{d.description}</p>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-20">
          <h3 className="text-center text-2xl font-bold text-navy">Así de simple es trabajar con nosotros</h3>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-6 hidden h-px bg-sky/50 md:block" />
            {PROCESS.map((p, i) => (
              <motion.li key={p.step} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }} className="relative">
                <span className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-navy bg-white font-bold text-navy">
                  {p.step}
                </span>
                <h4 className="mt-4 font-bold text-navy">{p.title}</h4>
                <p className="mt-1 text-sm text-charcoal/70">{p.description}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  // ⚠️ DATOS DE MUESTRA: los testimonios provienen de TESTIMONIALS (src/data/content.ts) — reemplazar por reseñas reales.
  return (
    <section id="testimonios" className="scroll-mt-20 bg-ice py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Clientes" title="Gerentes de tienda que ya duermen tranquilos" />
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-charcoal/70">
          <span className="flex text-steel">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} fill="currentColor" />
            ))}
          </span>
          <span className="font-semibold text-navy">4.9/5</span> en reseñas de clientes
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.06 }}
              className="flex flex-col rounded-2xl border border-sky/40 bg-white p-6"
              data-sample="true"
            >
              <span className="flex text-steel">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star key={k} size={15} fill="currentColor" />
                ))}
              </span>
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-charcoal/80">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-sky/25 pt-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <span>
                  <span className="block font-semibold text-navy">{t.name}</span>
                  <span className="block text-xs text-charcoal/60">
                    {t.role} · {t.store}
                  </span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const f = useVisitForm()
  const input =
    'mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-charcoal outline-none transition focus:border-navy focus:ring-2 focus:ring-sky/40'
  const border = (k: keyof typeof f.errors) => (f.errors[k] ? 'border-red-400' : 'border-sky/50')
  return (
    <section id="contacto" className="scroll-mt-20 bg-navy py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <motion.div {...fadeUp}>
          <p className="text-sm font-semibold uppercase tracking-wider text-sky">Visita técnica sin costo*</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Agenda una evaluación en tu local
          </h2>
          <p className="mt-5 max-w-lg text-lg text-white/75">
            Un técnico visita tu tienda, revisa lo que necesitas y en menos de 24 horas recibes un presupuesto detallado por
            escrito.
          </p>
          <div className="mt-8 space-y-3">
            <a
              href={whatsappUrl(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 text-white ring-1 ring-white/10 transition hover:bg-white/10"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy">
                <WhatsAppIcon size={22} />
              </span>
              <span>
                <span className="block text-sm text-sky">¿Prefieres escribir?</span>
                <span className="font-semibold">WhatsApp {BRAND.phoneDisplay}</span>
              </span>
            </a>
            <a
              href={`mailto:${BRAND.email}`}
              className="flex items-center gap-4 rounded-2xl bg-white/5 p-4 text-white ring-1 ring-white/10 transition hover:bg-white/10"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy">
                <Mail size={20} />
              </span>
              <span>
                <span className="block text-sm text-sky">Correo</span>
                <span className="font-semibold">{BRAND.email}</span>
              </span>
            </a>
          </div>
          <p className="mt-4 text-xs text-white/45">*Visita sin costo dentro del área metropolitana (texto de muestra).</p>
        </motion.div>

        <motion.div {...fadeUp} className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
          {f.submitted ? (
            <div className="py-10 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ice text-steel">
                <CheckCircle2 size={34} />
              </span>
              <h3 className="mt-5 text-2xl font-bold text-navy">¡Solicitud lista, {f.data.name.split(' ')[0]}!</h3>
              <p className="mt-2 text-charcoal/70">
                Abrimos WhatsApp con tus datos. Si no se abrió, usa uno de estos botones:
              </p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                <a href={f.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 font-semibold text-white">
                  <WhatsAppIcon size={18} /> WhatsApp
                </a>
                <a href={f.mailto} className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky/60 px-5 py-3 font-semibold text-navy">
                  <Mail size={18} /> Enviar por correo
                </a>
              </div>
              <button onClick={f.reset} className="mt-6 text-sm font-medium text-steel underline">
                Enviar otra solicitud
              </button>
            </div>
          ) : (
            <form onSubmit={f.onSubmit} noValidate className="space-y-4">
              <h3 className="text-xl font-bold text-navy">Solicitar visita técnica</h3>
              <label className="block">
                <span className="text-sm font-semibold text-charcoal">Nombre</span>
                <input
                  className={`${input} ${border('name')}`}
                  placeholder="Ej. Mariana López"
                  value={f.data.name}
                  onChange={(e) => f.set('name')(e.target.value)}
                />
                {f.errors.name && <span className="mt-1 block text-xs text-red-500">{f.errors.name}</span>}
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-charcoal">Tipo de local</span>
                  <select className={`${input} ${border('storeType')}`} value={f.data.storeType} onChange={(e) => f.set('storeType')(e.target.value)}>
                    <option value="">Seleccionar…</option>
                    {STORE_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                  {f.errors.storeType && <span className="mt-1 block text-xs text-red-500">{f.errors.storeType}</span>}
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-charcoal">Servicio requerido</span>
                  <select className={`${input} ${border('service')}`} value={f.data.service} onChange={(e) => f.set('service')(e.target.value)}>
                    <option value="">Seleccionar…</option>
                    {SERVICES.map((s) => (
                      <option key={s.id}>{s.title}</option>
                    ))}
                    <option>Varios / no estoy seguro</option>
                  </select>
                  {f.errors.service && <span className="mt-1 block text-xs text-red-500">{f.errors.service}</span>}
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-semibold text-charcoal">Fecha preferida</span>
                <input
                  type="date"
                  min={todayISO()}
                  className={`${input} ${border('date')}`}
                  value={f.data.date}
                  onChange={(e) => f.set('date')(e.target.value)}
                />
                {f.errors.date && <span className="mt-1 block text-xs text-red-500">{f.errors.date}</span>}
              </label>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-5 py-4 font-semibold text-white shadow-lg shadow-navy/25 transition hover:bg-steel"
              >
                <CalendarCheck size={20} /> Agendar visita técnica
              </button>
              <p className="text-center text-xs text-charcoal/55">Te confirmamos fecha y hora por WhatsApp en menos de 2 horas hábiles.</p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-charcoal pb-28 pt-14 text-white/70 sm:pb-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo mark="#FFFFFF" glyph="#2B2E33" text="#FFFFFF" tagline="#7FA2C2" size={42} />
          <p className="mt-4 max-w-sm text-sm">
            Mantenimiento preventivo, correctivo y adecuaciones estéticas para locales comerciales. {BRAND.city}.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Servicios</p>
          <ul className="mt-3 space-y-2 text-sm">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <a href="#servicios" className="hover:text-white">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Contacto</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                {BRAND.email}
              </a>
            </li>
            <li>WhatsApp {BRAND.phoneDisplay}</li>
            <li>{BRAND.hours}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-xs text-white/45 sm:px-6">
        © {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados.
      </div>
    </footer>
  )
}

export default function ProposalOne() {
  return (
    <div className="min-h-screen bg-white font-sans text-charcoal">
      <div className="bg-navy px-4 py-2 text-center text-xs font-medium text-white/85 sm:text-sm">
        <span className="text-sky">●</span> Trabajos nocturnos y fines de semana para no detener tus ventas ·{' '}
        <a href="#contacto" className="font-semibold text-white underline underline-offset-2">
          Agenda hoy
        </a>
      </div>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <BeforeAfter />
        <Guarantees />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <a
        href={whatsappUrl(DEFAULT_WA_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Cotizar por WhatsApp"
        className="fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-xl shadow-navy/40 transition hover:scale-105 hover:bg-steel sm:bottom-6 sm:right-6"
      >
        <WhatsAppIcon size={28} />
      </a>
    </div>
  )
}
