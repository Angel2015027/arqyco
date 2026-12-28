import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { PROCESS } from '../../data/content'
import { inView } from '../../lib/theme'

/** Pasos de trabajo, con una línea que avanza con el scroll. */
export default function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <div ref={ref} className="relative mx-auto mt-20 max-w-6xl">
      <h3 className="mb-8 font-display text-xl font-semibold text-white">Secuencia de trabajo</h3>
      <div className="relative">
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
    </div>
  )
}
