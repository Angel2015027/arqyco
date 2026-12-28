import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useQuoteBuilder } from '../../hooks/useQuoteBuilder'
import { ServicePicker, UrgencyPicker } from './QuotePickers'
import WhatsAppIcon from './WhatsAppIcon'

/** Selector de servicio previo a abrir el chat de WhatsApp. */
export default function QuickQuoteModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const q = useQuoteBuilder()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="qq-title"
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-sky/25 bg-[#0d1d30]/90 p-6 text-white shadow-[0_0_60px_rgba(59,98,133,0.45)] backdrop-blur-2xl sm:rounded-3xl sm:p-8"
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute right-4 top-4 rounded-full p-2 text-white/70 hover:bg-white/10" aria-label="Cerrar">
              <X size={20} />
            </button>
            <p className="pr-8 text-sm text-sky">Cotización exprés · respuesta en menos de 24 h</p>
            <h3 id="qq-title" className="mt-1 text-2xl font-display font-semibold text-white">
              ¿Qué necesita tu local?
            </h3>

            <div className="mt-5">
              <ServicePicker selected={q.selected} onToggle={q.toggle} />
            </div>

            <p className="mb-2 mt-5 text-sm text-sky">Prioridad</p>
            <UrgencyPicker value={q.urgency} onChange={q.setUrgency} />

            <pre className="mt-5 max-h-40 overflow-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/30 p-3 text-xs leading-relaxed text-white/70">
              {q.message}
            </pre>

            <a
              href={q.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-steel to-sky px-5 py-3.5 font-bold text-navy transition hover:brightness-110"
            >
              <WhatsAppIcon size={20} /> Abrir chat de WhatsApp
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
