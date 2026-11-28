import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, Menu, Plus, X } from 'lucide-react'
import Logo from '../shared/Logo'
import WhatsAppIcon from '../shared/WhatsAppIcon'
import BeforeAfterSlider from '../shared/BeforeAfterSlider'
import QuickQuoteModal from '../shared/QuickQuoteModal'
import {
  BRAND,
  CASES,
  DEFAULT_WA_MESSAGE,
  DIFFERENTIATORS,
  IMAGES,
  NAV_LINKS,
  PROCESS,
  SERVICES,
  STORE_TYPES,
  TESTIMONIALS,
  whatsappUrl,
} from '../../data/content'
import { todayISO, useVisitForm } from '../../hooks/useVisitForm'

/* ══════════════════════════════════════════════════════════════
 * PROPUESTA 2 — Editorial arquitectónico & corporativo premium
 * Serif editorial + mono técnica, retícula asimétrica, líneas 1px.
 * ══════════════════════════════════════════════════════════════ */

const LINE = 'border-sky/30'
const reveal = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
} as const

function Mono({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`font-mono text-[11px] uppercase tracking-[0.2em] ${className}`}>{children}</span>
}

function SectionLabel({ num, label, dark = false }: { num: string; label: string; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-4 border-b pb-4 ${dark ? 'border-white/20' : LINE}`}>
      <Mono className={dark ? 'text-sky' : 'text-steel'}>§ {num}</Mono>
      <span className={`h-px flex-1 ${dark ? 'bg-white/15' : 'bg-sky/30'}`} />
      <Mono className={dark ? 'text-white/70' : 'text-charcoal/60'}>{label}</Mono>
    </div>
  )
}

function Navbar({ onQuote }: { onQuote: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <header className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur ${LINE}`}>
      <div className="mx-auto flex h-16 max-w-[1400px] items-stretch justify-between sm:h-[72px]">
        <a href="#top" className={`flex items-center border-r px-4 sm:px-6 ${LINE}`} aria-label="Inicio">
          <Logo size={34} />
        </a>
        <nav className="hidden flex-1 items-stretch xl:flex">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={`group flex flex-1 items-center justify-center gap-2 border-r px-4 font-mono text-[11px] uppercase tracking-[0.18em] text-charcoal/70 transition hover:bg-ice hover:text-navy ${LINE}`}
            >
              <span className="text-sky group-hover:text-steel">0{i + 1}</span> {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-stretch">
          <button
            onClick={onQuote}
            className="flex items-center gap-2 bg-navy px-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition hover:bg-steel sm:px-6"
          >
            <WhatsAppIcon size={16} /> <span className="hidden sm:inline">Cotizar</span> <ArrowUpRight size={15} />
          </button>
          <button
            onClick={() => setOpen(true)}
            className={`flex items-center border-l px-4 text-navy xl:hidden ${LINE}`}
            aria-label="Abrir menú"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy text-white"
          >
            <div className="flex h-16 items-center justify-between border-b border-white/15 px-4">
              <Logo size={32} mark="#FFFFFF" glyph="#0A2A48" text="#FFFFFF" tagline="#7FA2C2" />
              <button onClick={() => setOpen(false)} aria-label="Cerrar menú" className="p-2">
                <X size={24} />
              </button>
            </div>
            <nav className="flex-1">
              {NAV_LINKS.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-white/10 px-4 py-5"
                >
                  <Mono className="text-sky">0{i + 1}</Mono>
                  <span className="font-serif text-3xl">{l.label}</span>
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero({ onQuote }: { onQuote: () => void }) {
  return (
    <section id="top" className={`border-b ${LINE}`}>
      <div className="mx-auto grid max-w-[1400px] lg:grid-cols-12">
        <div className={`flex flex-col justify-between border-b px-4 py-12 sm:px-8 sm:py-16 lg:col-span-7 lg:border-b-0 lg:border-r lg:px-12 lg:py-20 ${LINE}`}>
          <div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Mono className="text-steel">Facility Management · Retail</Mono>
              <Mono className="text-charcoal/40">{BRAND.city}</Mono>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 font-serif text-[2.6rem] font-light leading-[1.02] tracking-[-0.02em] text-navy sm:text-6xl xl:text-[5.2rem]"
            >
              Mantenimiento con <em className="font-normal text-steel">precisión</em> de arquitecto, para tiendas que no
              pueden detenerse.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal/75"
            >
              Gestionamos pintura, iluminación, electricidad, climatización y montaje en boutiques y locales comerciales con un
              protocolo técnico: presupuesto en menos de 24 horas, limpieza quirúrgica al terminar y garantía firmada.
            </motion.p>
          </div>

          <div className="mt-12">
            <dl className={`grid grid-cols-3 border-y ${LINE}`}>
              {[
                { k: 'Presupuesto', v: '< 24 HRS' },
                { k: 'Residuos en tienda', v: '0.0 %' },
                { k: 'Garantía escrita', v: '100 %' },
              ].map((s, i) => (
                <div key={s.k} className={`py-5 ${i > 0 ? `border-l pl-3 sm:pl-6 ${LINE}` : 'pr-3'}`}>
                  <dt>
                    <Mono className="!text-[9px] text-charcoal/50 sm:!text-[11px]">{s.k}</Mono>
                  </dt>
                  <dd className="mt-2 font-mono text-lg font-semibold text-navy sm:text-3xl">{s.v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={onQuote}
                className="group flex items-center justify-between gap-6 bg-navy px-6 py-5 text-left text-white transition hover:bg-steel sm:min-w-[280px]"
              >
                <span>
                  <Mono className="block text-sky">Respuesta inmediata</Mono>
                  <span className="mt-1 block text-lg font-medium">Cotizar por WhatsApp</span>
                </span>
                <ArrowUpRight className="transition group-hover:-translate-y-1 group-hover:translate-x-1" />
              </button>
              <a
                href="#contacto"
                className="group flex items-center justify-between gap-6 border border-navy px-6 py-5 text-navy transition hover:bg-ice sm:min-w-[280px]"
              >
                <span>
                  <Mono className="block text-steel">Evaluación en sitio</Mono>
                  <span className="mt-1 block text-lg font-medium">Agendar visita técnica</span>
                </span>
                <ArrowRight className="transition group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Visual con retícula de plano */}
        <div className="relative min-h-[420px] overflow-hidden bg-navy lg:col-span-5">
          <motion.img
            src={IMAGES.boutique}
            alt="Interior de boutique con iluminación de exhibición"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-navy/10" />
          <div className="blueprint-grid absolute inset-0 opacity-70" />
          {/* marcas de corte */}
          {['left-4 top-4 border-l border-t', 'right-4 top-4 border-r border-t', 'left-4 bottom-4 border-l border-b', 'right-4 bottom-4 border-r border-b'].map((c) => (
            <span key={c} className={`absolute h-6 w-6 border-white/70 ${c}`} />
          ))}
          <div className="absolute left-8 top-8 font-mono text-[10px] uppercase tracking-[0.2em] text-white/70">
            Lámina A-01
            <br />
            Boutique · Planta de exhibición
          </div>
          {/* cotas */}
          <div className="absolute right-8 top-1/3 hidden items-center gap-2 font-mono text-[10px] text-sky sm:flex">
            <span className="h-px w-16 bg-sky" /> 3000K · CRI 95
          </div>
          <div className="absolute left-8 top-1/2 hidden items-center gap-2 font-mono text-[10px] text-sky sm:flex">
            Muro A · Pintura lavable <span className="h-px w-12 bg-sky" />
          </div>
          <div className="absolute inset-x-6 bottom-6 bg-white p-5 sm:inset-x-8 sm:bottom-8">
            <div className="flex items-center justify-between">
              <Mono className="text-steel">Ficha técnica · muestra</Mono>
              <Mono className="text-charcoal/40">REF 0428</Mono>
            </div>
            <div className={`mt-3 grid grid-cols-3 gap-3 border-t pt-3 ${LINE}`}>
              {[
                ['Ejecución', '2 noches'],
                ['Cierre', '0 h'],
                ['Garantía', '12 meses'],
              ].map(([k, v]) => (
                <div key={k}>
                  <Mono className="block !text-[9px] text-charcoal/50">{k}</Mono>
                  <span className="font-serif text-xl text-navy">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* índice de servicios */}
      <div className={`overflow-hidden border-t bg-ice py-3 ${LINE}`}>
        <motion.div
          className="flex w-max gap-10 whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        >
          {[...SERVICES, ...SERVICES].map((s, i) => (
            <Mono key={i} className="text-navy/70">
              {s.num} / {s.title}
              <span className="ml-10 text-sky">✕</span>
            </Mono>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Services() {
  const [open, setOpen] = useState<string | null>(SERVICES[0].id)
  return (
    <section id="servicios" className="scroll-mt-16 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <SectionLabel num="01" label="Servicios especializados" />
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <motion.h2 {...reveal} className="font-serif text-4xl font-light leading-tight text-navy sm:text-5xl lg:col-span-5">
            Seis disciplinas técnicas. <em className="text-steel">Un solo responsable.</em>
          </motion.h2>
          <motion.p {...reveal} className="self-end text-lg leading-relaxed text-charcoal/70 lg:col-span-5 lg:col-start-8">
            Cada intervención se planifica como un proyecto: levantamiento, cronograma fuera de horario comercial, ejecución
            y entrega documentada.
          </motion.p>
        </div>

        <div className={`mt-14 border-t ${LINE}`}>
          {SERVICES.map((s) => {
            const isOpen = open === s.id
            const Icon = s.icon
            return (
              <div key={s.id} className={`border-b ${LINE}`}>
                <button
                  onClick={() => setOpen(isOpen ? null : s.id)}
                  aria-expanded={isOpen}
                  className={`group grid w-full grid-cols-12 items-center gap-4 py-6 text-left transition sm:py-8 ${isOpen ? 'bg-ice' : 'hover:bg-ice/60'}`}
                >
                  <span className="col-span-2 pl-2 font-mono text-sm text-steel sm:col-span-1 sm:pl-4">{s.num}</span>
                  <span className="col-span-8 font-serif text-2xl text-navy sm:col-span-6 sm:text-4xl">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-charcoal/40 max-sm:hidden">
                      {s.num} /{' '}
                    </span>
                    {s.title}
                  </span>
                  <Mono className="col-span-4 hidden text-charcoal/50 md:block">{s.turnaround}</Mono>
                  <span className="col-span-2 flex justify-end pr-2 sm:col-span-1 sm:pr-4">
                    <span
                      className={`flex h-10 w-10 items-center justify-center border transition ${
                        isOpen ? 'rotate-45 border-navy bg-navy text-white' : 'border-sky/50 text-navy group-hover:border-navy'
                      }`}
                    >
                      <Plus size={18} />
                    </span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden bg-ice"
                    >
                      <div className="grid grid-cols-12 gap-4 px-2 pb-8 sm:px-4">
                        <div className="col-span-12 sm:col-span-1">
                          <Icon size={28} strokeWidth={1.25} className="text-steel" />
                        </div>
                        <p className="col-span-12 text-lg leading-relaxed text-charcoal/80 sm:col-span-6">{s.description}</p>
                        <div className="col-span-12 sm:col-span-5">
                          <ul className={`border-t ${LINE}`}>
                            {s.bullets.map((b, i) => (
                              <li key={b} className={`flex items-center justify-between border-b py-2.5 ${LINE}`}>
                                <span className="text-charcoal">{b}</span>
                                <Mono className="text-sky">{s.num}.{i + 1}</Mono>
                              </li>
                            ))}
                          </ul>
                          <a
                            href={whatsappUrl(`Hola ARQ & Co, quiero cotizar: ${s.title}.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-navy underline decoration-sky underline-offset-4 hover:text-steel"
                          >
                            Solicitar presupuesto <ArrowUpRight size={14} />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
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
    <section id="antes-despues" className="scroll-mt-16 bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <SectionLabel num="02" label="Registro de obra · Antes / Después" dark />
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Mono className="text-sky">
              Caso {String(idx + 1).padStart(2, '0')} / {String(CASES.length).padStart(2, '0')}
            </Mono>
            <AnimatePresence mode="wait">
              <motion.div key={c.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <h2 className="mt-4 font-serif text-3xl font-light leading-tight sm:text-4xl">{c.title}</h2>
                <dl className="mt-8 border-t border-white/15">
                  {[
                    ['Ubicación', c.location],
                    ['Ejecución', c.duration],
                    ['Alcance', c.scope.join(' · ')],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-3 gap-4 border-b border-white/15 py-4">
                      <dt>
                        <Mono className="text-sky">{k}</Mono>
                      </dt>
                      <dd className="col-span-2 text-white/85">{v}</dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex items-center gap-2">
              <button
                onClick={() => setIdx((idx - 1 + CASES.length) % CASES.length)}
                className="flex h-12 w-12 items-center justify-center border border-white/30 transition hover:bg-white hover:text-navy"
                aria-label="Caso anterior"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                onClick={() => setIdx((idx + 1) % CASES.length)}
                className="flex h-12 w-12 items-center justify-center border border-white/30 transition hover:bg-white hover:text-navy"
                aria-label="Caso siguiente"
              >
                <ArrowRight size={18} />
              </button>
              <div className="ml-4 flex gap-1.5">
                {CASES.map((cs, i) => (
                  <button
                    key={cs.id}
                    onClick={() => setIdx(i)}
                    aria-label={`Ver caso ${i + 1}`}
                    className={`h-1 transition-all ${i === idx ? 'w-10 bg-sky' : 'w-5 bg-white/30 hover:bg-white/60'}`}
                  />
                ))}
              </div>
            </div>
          </div>
          <motion.div {...reveal} className="lg:col-span-8">
            <BeforeAfterSlider
              image={c.image}
              alt={c.title}
              variant="editorial"
              beforeLabel="Antes · Estado inicial"
              afterLabel="Después · Entrega"
              overlay={<div className="blueprint-grid pointer-events-none absolute inset-0 opacity-30" />}
            />
            <div className="mt-3 flex justify-between">
              <Mono className="text-white/50">Fig. {idx + 1} — Comparativa de iluminación y acabados</Mono>
              <Mono className="hidden text-white/50 sm:block">← Arrastrar →</Mono>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Guarantees() {
  return (
    <section id="garantias" className="scroll-mt-16 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <SectionLabel num="03" label="Protocolo ARQ & Co" />
        <motion.h2 {...reveal} className="mt-10 max-w-3xl font-serif text-4xl font-light leading-tight text-navy sm:text-5xl">
          Tres estándares <em className="text-steel">no negociables</em> en cada intervención.
        </motion.h2>
        <div className={`mt-14 grid border-y md:grid-cols-3 ${LINE}`}>
          {DIFFERENTIATORS.map((d, i) => (
            <motion.div
              key={d.key}
              {...reveal}
              transition={{ ...reveal.transition, delay: i * 0.1 }}
              className={`py-10 md:px-8 ${i > 0 ? `border-t md:border-l md:border-t-0 ${LINE}` : 'md:pl-0'}`}
            >
              <Mono className="text-steel">Estándar 0{i + 1}</Mono>
              <p className="mt-6 font-mono text-5xl font-semibold tracking-tight text-navy">{d.stat.toUpperCase()}</p>
              <h3 className="mt-4 font-serif text-2xl text-navy">{d.title}</h3>
              <p className="mt-3 leading-relaxed text-charcoal/70">{d.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="relative overflow-hidden lg:col-span-5">
            <img src={IMAGES.cleaning} alt="Técnica limpiando ventanas al finalizar un trabajo" className="h-full min-h-[320px] w-full object-cover grayscale" />
            <div className="absolute inset-0 bg-navy/30 mix-blend-multiply" />
            <span className="absolute bottom-4 left-4 bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-navy">
              Limpieza quirúrgica post-obra
            </span>
          </div>
          <div className="lg:col-span-7">
            <Mono className="text-steel">Secuencia de trabajo</Mono>
            <ol className={`mt-6 border-t ${LINE}`}>
              {PROCESS.map((p, i) => (
                <motion.li
                  key={p.step}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: i * 0.08 }}
                  className={`grid grid-cols-12 gap-4 border-b py-6 ${LINE}`}
                >
                  <span className="col-span-2 font-mono text-2xl text-sky">{p.step}</span>
                  <div className="col-span-10">
                    <h4 className="font-serif text-2xl text-navy">{p.title}</h4>
                    <p className="mt-1 text-charcoal/70">{p.description}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  // ⚠️ DATOS DE MUESTRA: TESTIMONIALS en src/data/content.ts — reemplazar por reseñas reales.
  const [i, setI] = useState(0)
  const t = TESTIMONIALS[i]
  return (
    <section id="testimonios" className={`scroll-mt-16 border-t bg-ice py-20 sm:py-28 ${LINE}`}>
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <SectionLabel num="04" label="Testimonios de clientes" />
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="font-serif text-8xl leading-none text-sky">“</span>
            <AnimatePresence mode="wait">
              <motion.figure key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.45 }} data-sample="true">
                <blockquote className="-mt-6 font-serif text-2xl font-light leading-snug text-navy sm:text-4xl">{t.quote}</blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <span className="font-medium text-navy">{t.name}</span>
                  <Mono className="text-charcoal/50">{t.role}</Mono>
                  <Mono className="text-steel">{t.store}</Mono>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="lg:col-span-4">
            <ul className={`border-t ${LINE}`}>
              {TESTIMONIALS.map((x, k) => (
                <li key={x.name}>
                  <button
                    onClick={() => setI(k)}
                    className={`flex w-full items-center justify-between gap-4 border-b py-4 text-left transition ${LINE} ${
                      k === i ? 'text-navy' : 'text-charcoal/45 hover:text-navy'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <Mono>{String(k + 1).padStart(2, '0')}</Mono>
                      <span className="font-medium">{x.name}</span>
                    </span>
                    <Mono className={k === i ? 'text-steel' : ''}>{x.service}</Mono>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact({ onQuote }: { onQuote: () => void }) {
  const f = useVisitForm()
  const field = (err?: string) =>
    `mt-2 w-full border-0 border-b bg-transparent px-0 py-3 text-lg text-navy outline-none transition placeholder:text-charcoal/30 focus:border-navy ${
      err ? 'border-red-400' : 'border-sky/60'
    }`
  return (
    <section id="contacto" className="scroll-mt-16 bg-white">
      <div className={`mx-auto grid max-w-[1400px] border-t lg:grid-cols-12 ${LINE}`}>
        <div className="bg-navy px-4 py-16 text-white sm:px-8 lg:col-span-5 lg:px-12 lg:py-24">
          <Mono className="text-sky">§ 05 · Solicitud de visita técnica</Mono>
          <h2 className="mt-6 font-serif text-4xl font-light leading-tight sm:text-5xl">
            Evaluemos tu local <em className="text-sky">en sitio.</em>
          </h2>
          <p className="mt-6 max-w-md text-white/75">
            Un técnico levanta medidas, diagnostica y documenta. Recibes un presupuesto por partidas en menos de 24 horas.
          </p>
          <div className="mt-12 border-t border-white/15">
            <button onClick={onQuote} className="group flex w-full items-center justify-between border-b border-white/15 py-5 text-left">
              <span>
                <Mono className="block text-sky">WhatsApp</Mono>
                <span className="mt-1 block text-xl">{BRAND.phoneDisplay}</span>
              </span>
              <WhatsAppIcon size={22} className="transition group-hover:scale-110" />
            </button>
            <a href={`mailto:${BRAND.email}`} className="group flex items-center justify-between border-b border-white/15 py-5">
              <span>
                <Mono className="block text-sky">Correo</Mono>
                <span className="mt-1 block break-all text-xl">{BRAND.email}</span>
              </span>
              <Mail size={22} className="shrink-0 transition group-hover:scale-110" />
            </a>
            <div className="py-5">
              <Mono className="block text-sky">Horario</Mono>
              <span className="mt-1 block text-white/80">{BRAND.hours}</span>
            </div>
          </div>
        </div>
        <div className="px-4 py-16 sm:px-8 lg:col-span-7 lg:px-16 lg:py-24">
          {f.submitted ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Mono className="text-steel">Estado · Solicitud generada</Mono>
              <h3 className="mt-4 font-serif text-4xl text-navy">Gracias, {f.data.name.split(' ')[0]}.</h3>
              <p className="mt-4 max-w-md text-charcoal/70">
                Abrimos WhatsApp con tu solicitud. Si prefieres, envíala por correo y te confirmamos fecha y hora.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={f.whatsapp} target="_blank" rel="noopener noreferrer" className="bg-navy px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white">
                  Reabrir WhatsApp
                </a>
                <a href={f.mailto} className="border border-navy px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-navy">
                  Enviar por correo
                </a>
                <button onClick={f.reset} className="px-2 font-mono text-[11px] uppercase tracking-[0.18em] text-steel underline">
                  Nueva solicitud
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={f.onSubmit} noValidate className="grid gap-8 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <Mono className="text-steel">A · Nombre completo</Mono>
                <input className={field(f.errors.name)} placeholder="Nombre y apellido" value={f.data.name} onChange={(e) => f.set('name')(e.target.value)} />
                {f.errors.name && <Mono className="mt-1 block !text-[10px] text-red-500">{f.errors.name}</Mono>}
              </label>
              <label>
                <Mono className="text-steel">B · Tipo de local</Mono>
                <select className={field(f.errors.storeType)} value={f.data.storeType} onChange={(e) => f.set('storeType')(e.target.value)}>
                  <option value="">Seleccionar</option>
                  {STORE_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                {f.errors.storeType && <Mono className="mt-1 block !text-[10px] text-red-500">{f.errors.storeType}</Mono>}
              </label>
              <label>
                <Mono className="text-steel">C · Servicio requerido</Mono>
                <select className={field(f.errors.service)} value={f.data.service} onChange={(e) => f.set('service')(e.target.value)}>
                  <option value="">Seleccionar</option>
                  {SERVICES.map((s) => (
                    <option key={s.id}>{s.title}</option>
                  ))}
                  <option>Varios / diagnóstico general</option>
                </select>
                {f.errors.service && <Mono className="mt-1 block !text-[10px] text-red-500">{f.errors.service}</Mono>}
              </label>
              <label className="sm:col-span-2">
                <Mono className="text-steel">D · Fecha preferida</Mono>
                <input type="date" min={todayISO()} className={field(f.errors.date)} value={f.data.date} onChange={(e) => f.set('date')(e.target.value)} />
                {f.errors.date && <Mono className="mt-1 block !text-[10px] text-red-500">{f.errors.date}</Mono>}
              </label>
              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <Mono className="text-charcoal/45">Confirmación en &lt; 2 h hábiles</Mono>
                <button type="submit" className="group flex items-center justify-between gap-8 bg-navy px-6 py-5 text-white transition hover:bg-steel">
                  <span className="font-mono text-[12px] uppercase tracking-[0.18em]">Agendar visita técnica</span>
                  <ArrowRight size={18} className="transition group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className={`border-t bg-white pb-24 ${LINE}`}>
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div className={`grid gap-8 border-b py-12 md:grid-cols-12 ${LINE}`}>
          <div className="md:col-span-5">
            <Logo size={44} />
          </div>
          <div className="md:col-span-4">
            <Mono className="text-steel">Disciplinas</Mono>
            <ul className="mt-3 grid grid-cols-2 gap-1 text-sm text-charcoal/70">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  {s.num} {s.short}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <Mono className="text-steel">Contacto</Mono>
            <p className="mt-3 text-sm text-charcoal/70">
              <a href={`mailto:${BRAND.email}`} className="hover:text-navy">
                {BRAND.email}
              </a>
              <br />
              {BRAND.phoneDisplay}
              <br />
              {BRAND.city}
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row">
          <Mono className="text-charcoal/40">© {new Date().getFullYear()} {BRAND.name}</Mono>
          <Mono className="text-charcoal/40">Mantenimiento · Adecuaciones · Retail</Mono>
        </div>
      </div>
    </footer>
  )
}

export default function ProposalTwo() {
  const [quoteOpen, setQuoteOpen] = useState(false)
  const openQuote = () => setQuoteOpen(true)
  return (
    <div className="min-h-screen bg-white font-sans text-charcoal">
      <Navbar onQuote={openQuote} />
      <main>
        <Hero onQuote={openQuote} />
        <Services />
        <BeforeAfter />
        <Guarantees />
        <Testimonials />
        <Contact onQuote={openQuote} />
      </main>
      <Footer />
      <button
        onClick={openQuote}
        aria-label="Cotizar por WhatsApp"
        className="fixed bottom-20 right-4 z-40 flex items-center gap-2 border border-white/20 bg-navy px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white shadow-xl transition hover:bg-steel sm:bottom-6 sm:right-6"
      >
        <WhatsAppIcon size={18} /> <span className="hidden sm:inline">Cotizar</span>
      </button>
      <QuickQuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} variant="editorial" />
      {/* Fallback directo sin modal (accesibilidad / sin JS) */}
      <noscript>
        <a href={whatsappUrl(DEFAULT_WA_MESSAGE)}>Cotizar por WhatsApp</a>
      </noscript>
    </div>
  )
}
