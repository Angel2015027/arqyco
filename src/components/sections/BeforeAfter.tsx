import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { CASES, type CaseDisplay, type TransformationCase } from '../../data/cases'
import { ease, glass, inView } from '../../lib/theme'
import BeforeAfterPair from '../shared/BeforeAfterPair'
import BeforeAfterSlider from '../shared/BeforeAfterSlider'
import Section from '../shared/Section'
import SectionHead from '../shared/SectionHead'

const pad = (n: number) => String(n).padStart(2, '0')

/** Las fotos verticales usan un marco angosto y ceden espacio a la descripción. */
const LAYOUT: Record<CaseDisplay, { grid: string; frame: string }> = {
  landscape: { grid: 'lg:grid-cols-[1fr_340px]', frame: '' },
  portrait: { grid: 'lg:grid-cols-[380px_1fr]', frame: 'max-w-[380px]' },
  pair: { grid: 'lg:grid-cols-[1fr_340px]', frame: '' },
}

const STEPS = [
  { label: 'Caso anterior', delta: -1, icon: ArrowLeft },
  { label: 'Caso siguiente', delta: 1, icon: ArrowRight },
]

function Comparison({ item }: { item: TransformationCase }) {
  const photos = { beforeImage: item.beforeImage, afterImage: item.afterImage, alt: item.title }
  if (item.display === 'pair') return <BeforeAfterPair {...photos} />
  return (
    <BeforeAfterSlider
      {...photos}
      introSweep
      aspect={item.display === 'portrait' ? 'aspect-[9/16]' : 'aspect-[4/3] sm:aspect-[16/10]'}
    />
  )
}

export default function BeforeAfter() {
  const [idx, setIdx] = useState(0)
  const current = CASES[idx]
  const layout = LAYOUT[current.display]
  const step = (delta: number) => setIdx((i) => (i + delta + CASES.length) % CASES.length)

  return (
    <Section id="antes-despues" className="overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-steel/30 blur-[120px]" />
      <SectionHead
        eyebrow="Registro de obra · Antes / Después"
        title={
          <>
            Desliza y mira la <span className="bg-gradient-to-r from-sky to-white bg-clip-text text-transparent">transformación</span>
          </>
        }
      />
      <div className="relative mx-auto mt-10 flex max-w-6xl flex-wrap justify-center gap-2">
        {CASES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setIdx(i)}
            aria-pressed={i === idx}
            className={`relative rounded-full px-4 py-2 text-sm transition ${i === idx ? 'text-navy' : 'text-white/70 hover:text-white'}`}
          >
            {i === idx && <motion.span layoutId="case-pill" className="absolute inset-0 rounded-full bg-sky shadow-[0_0_24px_rgba(127,162,194,0.6)]" />}
            <span className="relative">{c.title}</span>
          </button>
        ))}
      </div>
      <motion.div {...inView()} className={`relative mx-auto mt-8 grid max-w-6xl gap-3 ${layout.grid}`}>
        <div
          className={`mx-auto w-full self-start rounded-[28px] border border-sky/25 p-1.5 shadow-[0_0_80px_rgba(59,98,133,0.35)] ${layout.frame}`}
        >
          <Comparison key={current.id} item={current} />
        </div>
        <div className={`flex flex-col rounded-3xl p-6 sm:p-8 ${glass}`}>
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-sky" aria-live="polite">
              Caso {pad(idx + 1)} / {pad(CASES.length)}
            </p>
            <div className="flex gap-2">
              {STEPS.map(({ label, delta, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => step(delta)}
                  aria-label={label}
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-white transition hover:bg-white/10 ${glass}`}
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease }}
              className="my-auto max-w-xl py-6"
            >
              <p className="text-sm text-white/60">{current.space}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-white">{current.title}</h3>
              <p className="mt-4 leading-relaxed text-white/70">{current.description}</p>
              <ul className="mt-6 space-y-2.5">
                {current.scope.map((s) => (
                  <li key={s} className="flex items-start gap-2 text-sm text-white/75">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-sky" /> {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
          <a href="#ticket" className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-white/80 transition hover:text-white">
            Quiero un cambio así <ArrowUpRight size={15} />
          </a>
        </div>
      </motion.div>
    </Section>
  )
}
