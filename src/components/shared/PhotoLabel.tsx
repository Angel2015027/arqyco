const SIDES = {
  left: 'left-3 border-white/10 text-white/80 sm:left-4',
  right: 'right-3 border-white/20 text-white sm:right-4',
}

/** Etiqueta sobre una fotografía ("Antes", "Después"). */
export default function PhotoLabel({ side = 'left', children }: { side?: keyof typeof SIDES; children: string }) {
  return (
    <span
      className={`pointer-events-none absolute top-3 rounded-full border bg-black/50 px-3 py-1.5 text-xs backdrop-blur-md sm:top-4 ${SIDES[side]}`}
    >
      {children}
    </span>
  )
}
