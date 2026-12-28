import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

/** Botón principal con destello al pasar el cursor. */
export default function GlowButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-sky via-[#a9c3db] to-sky px-7 py-4 font-display font-semibold text-navy shadow-[0_0_40px_rgba(127,162,194,0.45)] transition-shadow hover:shadow-[0_0_60px_rgba(127,162,194,0.7)]"
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative flex items-center gap-2.5">{children}</span>
    </motion.button>
  )
}
