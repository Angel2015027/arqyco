import { motion } from 'framer-motion'
import { STATS } from '../../data/content'
import { glass, inView } from '../../lib/theme'
import AnimatedCounter from '../shared/AnimatedCounter'

/** Cifras clave del servicio. */
export default function Stats() {
  return (
    <section className="relative px-4 py-10 sm:px-6">
      <div className={`mx-auto grid max-w-6xl grid-cols-3 divide-x divide-white/10 rounded-3xl ${glass}`}>
        {STATS.map((s, i) => (
          <motion.div key={s.label} {...inView(i * 0.08)} className="px-2 py-6 text-center sm:p-8">
            <p className="font-display text-2xl font-semibold text-white sm:text-5xl">
              <AnimatedCounter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-xs text-white/55 sm:text-sm">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
