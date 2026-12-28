import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { glass, inView } from '../../lib/theme'
import Eyebrow from './Eyebrow'
import Section from './Section'

/** Panel destacado: presentación a la izquierda, formulario a la derecha. */
export default function SplitPanel({
  id,
  eyebrow,
  title,
  intro,
  aside,
  children,
}: {
  id: string
  eyebrow: string
  title: ReactNode
  intro: string
  aside: ReactNode
  children: ReactNode
}) {
  return (
    <Section id={id}>
      <motion.div
        {...inView()}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] border border-sky/25 bg-[radial-gradient(ellipse_at_top_left,#3B6285_0%,#0A2A48_45%,#111924_100%)] p-5 shadow-[0_0_120px_rgba(59,98,133,0.35)] sm:p-12"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky/30 blur-[100px]" />
        <div className="relative grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">{title}</h2>
            <p className="mt-5 max-w-md text-white/65">{intro}</p>
            <div className="mt-8">{aside}</div>
          </div>
          <div className={`min-w-0 rounded-3xl p-5 sm:p-8 ${glass} !bg-black/25`}>{children}</div>
        </div>
      </motion.div>
    </Section>
  )
}
