import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useTransform } from 'framer-motion'
import { ChevronsLeftRight } from 'lucide-react'
import PhotoLabel from './PhotoLabel'

const IMAGE = 'pointer-events-none absolute inset-0 h-full w-full object-cover'

const clampPercent = (value: number) => Math.min(100, Math.max(0, value))

interface BeforeAfterSliderProps {
  beforeImage: string
  afterImage: string
  beforeLabel?: string
  afterLabel?: string
  alt?: string
  initial?: number
  /** Animación de demostración al entrar en pantalla (barrido izquierda ↔ derecha). */
  introSweep?: boolean
  /** Clase de proporción (Tailwind), p. ej. 'aspect-[16/10]' */
  aspect?: string
}

/** Comparador Antes/Después arrastrable (mouse, touch y teclado). */
export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Antes',
  afterLabel = 'Después',
  alt = 'Local comercial',
  initial = 50,
  introSweep = false,
  aspect = 'aspect-[4/3]',
}: BeforeAfterSliderProps) {
  const ref = useRef<HTMLDivElement>(null)
  const pos = useMotionValue(initial)
  const [value, setValue] = useState(initial)
  const [dragging, setDragging] = useState(false)
  const [touched, setTouched] = useState(false)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  useMotionValueEvent(pos, 'change', (p) => setValue(Math.round(p)))
  const clip = useTransform(pos, (p) => `inset(0 ${100 - p}% 0 0)`)
  const left = useTransform(pos, (p) => `${p}%`)

  useEffect(() => {
    if (!introSweep || !inView || touched) return
    const controls = animate(pos, [initial, 18, 82, initial], { duration: 2.6, ease: 'easeInOut', delay: 0.3 })
    return () => controls.stop()
  }, [introSweep, inView, touched, initial, pos])

  const percentFromClientX = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect()
    return rect ? clampPercent(((clientX - rect.left) / rect.width) * 100) : pos.get()
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setTouched(true)
    setDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
    animate(pos, percentFromClientX(e.clientX), { type: 'spring', stiffness: 400, damping: 40 })
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    pos.stop()
    pos.set(percentFromClientX(e.clientX))
  }
  const onPointerUp = () => setDragging(false)

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2
    if (e.key === 'ArrowLeft') pos.set(clampPercent(pos.get() - step))
    else if (e.key === 'ArrowRight') pos.set(clampPercent(pos.get() + step))
    else if (e.key === 'Home') pos.set(0)
    else if (e.key === 'End') pos.set(100)
    else return
    e.preventDefault()
    setTouched(true)
  }

  return (
    <div
      ref={ref}
      className={`relative ${aspect} w-full select-none touch-pan-y overflow-hidden rounded-3xl ${
        dragging ? 'cursor-grabbing' : 'cursor-ew-resize'
      }`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* Después (fondo) */}
      <img src={afterImage} alt={`${alt} — después`} draggable={false} className={IMAGE} />

      {/* Antes (recortado) */}
      <motion.div className="pointer-events-none absolute inset-0" style={{ clipPath: clip }}>
        <img src={beforeImage} alt={`${alt} — antes`} draggable={false} className={IMAGE} />
      </motion.div>

      <PhotoLabel>{beforeLabel}</PhotoLabel>
      <PhotoLabel side="right">{afterLabel}</PhotoLabel>

      {/* Línea + manija */}
      <motion.div className="absolute inset-y-0 -translate-x-1/2" style={{ left }}>
        <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-sky shadow-[0_0_18px_4px_rgba(127,162,194,0.75)]" />
        <div
          role="slider"
          tabIndex={0}
          aria-label="Comparar antes y después"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          onKeyDown={onKeyDown}
          className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-sky/70 bg-navy/60 text-white shadow-[0_0_30px_rgba(127,162,194,0.6)] outline-none backdrop-blur-md transition-transform focus-visible:ring-4 focus-visible:ring-sky ${
            dragging ? 'scale-110' : 'scale-100'
          }`}
        >
          <ChevronsLeftRight size={22} />
        </div>
      </motion.div>

      {!touched && (
        <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/45 px-3 py-1 text-[11px] font-medium text-white backdrop-blur sm:bottom-4">
          Arrastra para comparar
        </span>
      )}
    </div>
  )
}
