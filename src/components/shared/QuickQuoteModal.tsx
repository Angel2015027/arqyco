import { AnimatePresence, motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { useEffect } from 'react'
import { SERVICES } from '../../data/content'
import { URGENCY_LABELS, useQuoteBuilder, type Urgency } from '../../hooks/useQuoteBuilder'
import WhatsAppIcon from './WhatsAppIcon'

type Variant = 'light' | 'editorial' | 'dark'

const THEME: Record<
  Variant,
  { panel: string; title: string; sub: string; chip: string; chipOn: string; cta: string; preview: string; close: string }
> = {
  light: {
    panel: 'bg-white text-charcoal rounded-3xl',
    title: 'font-display text-navy',
    sub: 'text-steel',
    chip: 'border border-sky/50 text-charcoal hover:border-steel rounded-xl',
    chipOn: 'border-2 border-navy bg-ice text-navy rounded-xl',
    cta: 'bg-navy text-white hover:bg-steel rounded-xl',
    preview: 'bg-ice text-charcoal/80 rounded-xl',
    close: 'text-charcoal/60 hover:bg-ice rounded-full',
  },
  editorial: {
    panel: 'bg-white text-charcoal rounded-none border border-navy',
    title: 'font-serif text-navy',
    sub: 'font-mono text-[11px] uppercase tracking-[0.2em] text-steel',
    chip: 'border border-sky/40 text-charcoal hover:border-navy rounded-none',
    chipOn: 'border border-navy bg-navy text-white rounded-none',
    cta: 'bg-navy text-white hover:bg-steel rounded-none font-mono uppercase tracking-[0.15em] text-sm',
    preview: 'bg-ice font-mono text-[12px] text-charcoal/80 rounded-none border-l-2 border-steel',
    close: 'text-navy hover:bg-ice rounded-none',
  },
  dark: {
    panel: 'bg-[#0d1d30]/90 text-white rounded-3xl border border-sky/25 backdrop-blur-2xl shadow-[0_0_60px_rgba(59,98,133,0.45)]',
    title: 'font-display text-white',
    sub: 'text-sky',
    chip: 'border border-white/10 bg-white/5 text-white/80 hover:border-sky/60 rounded-2xl',
    chipOn: 'border border-sky bg-sky/15 text-white rounded-2xl shadow-[0_0_20px_rgba(127,162,194,0.35)]',
    cta: 'bg-gradient-to-r from-steel to-sky text-navy font-bold hover:brightness-110 rounded-2xl',
    preview: 'bg-black/30 text-white/70 rounded-2xl border border-white/10',
    close: 'text-white/70 hover:bg-white/10 rounded-full',
  },
}

/** Selector de servicio previo a abrir el chat de WhatsApp. */
export default function QuickQuoteModal({
  open,
  onClose,
  variant = 'light',
}: {
  open: boolean
  onClose: () => void
  variant?: Variant
}) {
  const q = useQuoteBuilder()
  const t = THEME[variant]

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
            className={`relative max-h-[92vh] w-full max-w-lg overflow-y-auto p-6 sm:p-8 ${t.panel} max-sm:!rounded-b-none`}
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} className={`absolute right-4 top-4 p-2 ${t.close}`} aria-label="Cerrar">
              <X size={20} />
            </button>
            <p className={`text-sm ${t.sub}`}>Cotización exprés · respuesta en menos de 24 h</p>
            <h3 id="qq-title" className={`mt-1 text-2xl font-semibold ${t.title}`}>
              ¿Qué necesita tu local?
            </h3>

            <div className="mt-5 grid grid-cols-2 gap-2">
              {SERVICES.map((s) => {
                const on = q.selected.includes(s.id)
                const Icon = s.icon
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => q.toggle(s.id)}
                    aria-pressed={on}
                    className={`flex items-center gap-2 px-3 py-3 text-left text-sm transition ${on ? t.chipOn : t.chip}`}
                  >
                    <Icon size={18} className="shrink-0" />
                    <span className="flex-1 leading-tight">{s.short}</span>
                    {on && <Check size={16} className="shrink-0" />}
                  </button>
                )
              })}
            </div>

            <p className={`mt-5 text-sm ${t.sub}`}>Prioridad</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(Object.keys(URGENCY_LABELS) as Urgency[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => q.setUrgency(u)}
                  aria-pressed={q.urgency === u}
                  className={`px-2 py-2 text-xs sm:text-sm transition ${q.urgency === u ? t.chipOn : t.chip}`}
                >
                  {URGENCY_LABELS[u]}
                </button>
              ))}
            </div>

            <pre className={`mt-5 max-h-40 overflow-auto whitespace-pre-wrap p-3 text-xs leading-relaxed ${t.preview}`}>
              {q.message}
            </pre>

            <a
              href={q.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-5 flex w-full items-center justify-center gap-2 px-5 py-3.5 font-semibold transition ${t.cta}`}
            >
              <WhatsAppIcon size={20} /> Abrir chat de WhatsApp
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
