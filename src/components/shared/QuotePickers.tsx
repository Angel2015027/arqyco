import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { QUOTABLES, URGENCY_LABELS, type ServiceId, type Urgency } from '../../data/content'

function Chip({
  active,
  invalid,
  onClick,
  className,
  children,
}: {
  active: boolean
  invalid?: boolean
  onClick: () => void
  className: string
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-invalid={invalid}
      className={`rounded-2xl border transition ${
        active
          ? 'border-sky bg-sky/15 text-white shadow-[0_0_20px_rgba(127,162,194,0.35)]'
          : 'border-white/10 bg-white/5 text-white/80 hover:border-sky/60'
      } ${className}`}
    >
      {children}
    </button>
  )
}

export function ServicePicker({
  selected,
  onToggle,
  invalid,
}: {
  selected: ServiceId[]
  onToggle: (id: ServiceId) => void
  invalid?: boolean
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {QUOTABLES.map(({ id, short, icon: Icon }) => {
        const active = selected.includes(id)
        return (
          <Chip
            key={id}
            active={active}
            invalid={invalid}
            onClick={() => onToggle(id)}
            className="flex items-center gap-2 px-2.5 py-3 text-left text-xs sm:px-3 sm:text-sm"
          >
            <Icon size={18} className="shrink-0" />
            <span className="min-w-0 flex-1 leading-tight">{short}</span>
            {active && <Check size={16} className="hidden shrink-0 sm:block" />}
          </Chip>
        )
      })}
    </div>
  )
}

export function UrgencyPicker({ value, onChange }: { value: Urgency; onChange: (urgency: Urgency) => void }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {(Object.keys(URGENCY_LABELS) as Urgency[]).map((urgency) => (
        <Chip key={urgency} active={value === urgency} onClick={() => onChange(urgency)} className="px-2 py-2.5 text-xs sm:text-sm">
          {URGENCY_LABELS[urgency]}
        </Chip>
      ))}
    </div>
  )
}
