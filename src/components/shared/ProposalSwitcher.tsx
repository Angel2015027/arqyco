import { AnimatePresence, motion } from 'framer-motion'
import { Eye, EyeOff, Layers } from 'lucide-react'

export type ProposalId = 1 | 2 | 3

const OPTIONS: { id: ProposalId; label: string; hint: string }[] = [
  { id: 1, label: 'Propuesta 1', hint: 'Alta conversión' },
  { id: 2, label: 'Propuesta 2', hint: 'Editorial' },
  { id: 3, label: 'Propuesta 3', hint: 'Boutique Tech' },
]

/** Barra flotante del prototipo para alternar propuestas (no forma parte del sitio final). */
export default function ProposalSwitcher({
  current,
  onChange,
  hidden,
  onToggleHidden,
}: {
  current: ProposalId
  onChange: (id: ProposalId) => void
  hidden: boolean
  onToggleHidden: () => void
}) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[90] flex justify-center px-3">
      <AnimatePresence mode="wait" initial={false}>
        {hidden ? (
          <motion.button
            key="show"
            onClick={onToggleHidden}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.55, scale: 1 }}
            whileHover={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="pointer-events-auto fixed bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal text-white shadow-lg"
            aria-label="Mostrar selector de propuestas"
            title="Mostrar selector (tecla H)"
          >
            <Eye size={18} />
          </motion.button>
        ) : (
          <motion.div
            key="bar"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="pointer-events-auto flex max-w-full items-center gap-1 rounded-full border border-white/15 bg-charcoal/90 p-1.5 text-white shadow-2xl shadow-black/30 backdrop-blur-xl"
          >
            <span className="hidden items-center gap-1.5 pl-3 pr-2 text-[11px] font-medium uppercase tracking-widest text-sky md:flex">
              <Layers size={14} /> Prototipo
            </span>
            {OPTIONS.map((o) => {
              const active = o.id === current
              return (
                <button
                  key={o.id}
                  onClick={() => onChange(o.id)}
                  className="relative rounded-full px-3 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm"
                  aria-pressed={active}
                  title={`${o.label} · ${o.hint} (tecla ${o.id})`}
                >
                  {active && (
                    <motion.span
                      layoutId="switcher-pill"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                    />
                  )}
                  <span className={`relative ${active ? 'text-navy' : 'text-white/75 hover:text-white'}`}>
                    <span className="sm:hidden">P{o.id}</span>
                    <span className="hidden sm:inline">{o.label}</span>
                    <span className={`ml-1.5 hidden font-normal lg:inline ${active ? 'text-steel' : 'text-white/45'}`}>
                      · {o.hint}
                    </span>
                  </span>
                </button>
              )
            })}
            <button
              onClick={onToggleHidden}
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white"
              aria-label="Ocultar selector de propuestas"
              title="Ocultar barra (tecla H)"
            >
              <EyeOff size={17} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
