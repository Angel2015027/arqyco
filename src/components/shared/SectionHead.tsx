import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { inView } from '../../lib/theme'
import Eyebrow from './Eyebrow'

export default function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <motion.div {...inView()} className="mx-auto max-w-3xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-balance font-display text-4xl font-semibold tracking-[-0.02em] text-white sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-white/60">{sub}</p>}
    </motion.div>
  )
}
