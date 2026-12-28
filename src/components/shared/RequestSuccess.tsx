import { useEffect, useRef, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { glass } from '../../lib/theme'

/** Confirmación común a los formularios, con salidas a WhatsApp y correo. */
export default function RequestSuccess({
  title,
  whatsapp,
  mailto,
  resetLabel,
  onReset,
  children,
}: {
  title: string
  whatsapp: string
  mailto: string
  resetLabel: string
  onReset: () => void
  children: ReactNode
}) {
  // El formulario es más alto que la confirmación: sin esto quedaría fuera de pantalla
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
    ref.current?.scrollIntoView({ block: 'center', behavior: 'instant' })
  }, [])

  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      role="status"
      className="flex h-full flex-col items-center justify-center py-8 text-center outline-none"
    >
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-sky text-navy shadow-[0_0_40px_rgba(127,162,194,0.7)]"
      >
        <CheckCircle2 size={32} />
      </motion.span>
      <h3 className="mt-5 font-display text-2xl font-semibold text-white">{title}</h3>
      <div className="mt-2 max-w-sm text-white/60">{children}</div>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy">
          Reabrir WhatsApp
        </a>
        <a href={mailto} className={`rounded-full px-5 py-2.5 text-sm text-white ${glass}`}>
          Enviar por correo
        </a>
      </div>
      <button type="button" onClick={onReset} className="mt-5 text-sm text-sky underline">
        {resetLabel}
      </button>
    </motion.div>
  )
}
