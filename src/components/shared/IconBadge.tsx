import type { LucideIcon } from 'lucide-react'

export default function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky/30 bg-gradient-to-br from-steel/50 to-navy text-sky shadow-[0_0_24px_rgba(127,162,194,0.25)]">
      <Icon size={22} />
    </span>
  )
}
