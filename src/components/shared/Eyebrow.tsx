import type { ReactNode } from 'react'
import { glass } from '../../lib/theme'

export default function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-sky ${glass}`}>
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-sky" />
      </span>
      {children}
    </span>
  )
}
