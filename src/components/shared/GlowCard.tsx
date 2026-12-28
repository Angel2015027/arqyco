import type { MouseEvent, ReactNode } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { glass } from '../../lib/theme'

/** Tarjeta con "spotlight" que sigue al cursor y borde luminoso. */
export default function GlowCard({ children, className = '' }: { children: ReactNode; className?: string }) {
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
