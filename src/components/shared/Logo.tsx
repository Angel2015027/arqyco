import logoMark from '../../assets/logo/logo.png'
import { BRAND } from '../../data/content'

/** Isotipo oficial + nombre de la marca; `size` es la altura del isotipo en píxeles. */
export default function Logo({ size = 40 }: { size?: number }) {
  return (
    <span role="img" aria-label={BRAND.name} className="inline-flex items-center gap-2.5">
      <img src={logoMark} alt="" width={size} height={size} className="shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display font-bold tracking-tight text-white" style={{ fontSize: size * 0.5 }}>
          ARQ <span className="font-normal">&amp;</span> Co
        </span>
        <span
          className="mt-1 font-semibold uppercase tracking-[0.22em] text-sky"
          style={{ fontSize: Math.max(8, size * 0.2) }}
        >
          Servicios Integrales
        </span>
      </span>
    </span>
  )
}
