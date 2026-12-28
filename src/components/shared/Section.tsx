import type { ReactNode } from 'react'

/** Contenedor común: ancla de navegación, márgenes y ritmo vertical. */
export default function Section({ id, className = '', children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 ${className}`}>
      {children}
    </section>
  )
}
