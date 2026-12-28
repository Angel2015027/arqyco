import type { ReactNode } from 'react'

const GROUP =
  'flex min-w-full shrink-0 animate-marquee items-center justify-around motion-reduce:animate-none'

/**
 * Franja horizontal en movimiento continuo. El contenido se duplica para que
 * el ciclo no tenga saltos; la copia queda oculta a lectores de pantalla.
 */
export default function Marquee({
  children,
  duration,
  pauseOnHover = false,
}: {
  children: ReactNode
  /** Segundos que tarda una vuelta completa. */
  duration: number
  pauseOnHover?: boolean
}) {
  const cls = `${GROUP} ${pauseOnHover ? 'group-hover:[animation-play-state:paused]' : ''}`
  const style = { animationDuration: `${duration}s` }
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
      <div className={cls} style={style}>
        {children}
      </div>
      <div className={`${cls} motion-reduce:hidden`} style={style} aria-hidden="true">
        {children}
      </div>
    </div>
  )
}
