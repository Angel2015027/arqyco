interface LogoProps {
  /** Color del hexágono */
  mark?: string
  /** Color de la "S" interior */
  glyph?: string
  /** Color del texto "ARQ & Co" */
  text?: string
  /** Color de la línea "Servicios Integrales" */
  tagline?: string
  size?: number
  showText?: boolean
  className?: string
}

/** Isotipo: "S" geométrica dentro de un hexágono + logotipo ARQ & Co. */
export function LogoMark({ mark = '#2B2E33', glyph = '#FFFFFF', size = 40 }: Pick<LogoProps, 'mark' | 'glyph' | 'size'>) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <path d="M24 2 43 13v22L24 46 5 35V13z" fill={mark} />
      <path d="M24 6.6 39 15.3v17.4L24 41.4 9 32.7V15.3z" fill="none" stroke={glyph} strokeOpacity=".18" strokeWidth="1" />
      <path
        d="M31 15.5H19l-3.5 3.5v3.5l3.5 3.5h10l3.5 3.5v3.5L29 36.5H17"
        fill="none"
        stroke={glyph}
        strokeWidth="4"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
    </svg>
  )
}

export default function Logo({
  mark = '#2B2E33',
  glyph = '#FFFFFF',
  text = '#2B2E33',
  tagline = '#3B6285',
  size = 40,
  showText = true,
  className = '',
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Servicios Integrales ARQ & Co">
      <LogoMark mark={mark} glyph={glyph} size={size} />
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className="font-display font-bold tracking-tight"
            style={{ color: text, fontSize: size * 0.5 }}
          >
            ARQ <span style={{ fontWeight: 400 }}>&amp;</span> Co
          </span>
          <span
            className="mt-1 font-sans font-semibold uppercase"
            style={{ color: tagline, fontSize: Math.max(8, size * 0.2), letterSpacing: '0.22em' }}
          >
            Servicios Integrales
          </span>
        </span>
      )}
    </span>
  )
}
