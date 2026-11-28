import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useTransform } from 'framer-motion'
import { ChevronsLeftRight } from 'lucide-react'
import { AFTER_FILTER, BEFORE_FILTER } from '../../data/content'

export type SliderVariant = 'light' | 'editorial' | 'dark'

interface BeforeAfterSliderProps {
  /** Imagen del "después". Si no se pasa `beforeImage`, se usa la misma con filtros de "antes". */
  image: string
  beforeImage?: string
  beforeFilter?: string
  afterFilter?: string
  beforeLabel?: string
  afterLabel?: string
  alt?: string
  initial?: number
  /** Animación de demostración al entrar en pantalla (barrido izquierda ↔ derecha). */
  introSweep?: boolean
  variant?: SliderVariant
  className?: string
  /** Clase de proporción (Tailwind), p. ej. 'aspect-[16/10]' */
  aspect?: string
  /** Contenido extra sobre la imagen (p. ej. etiquetas técnicas). */
  overlay?: ReactNode
}

const VARIANT = {
  light: {
    line: 'bg-white',
    handle: 'bg-white text-navy shadow-xl shadow-navy/30 ring-4 ring-white/40',
    label: 'bg-white/90 text-navy backdrop-blur font-semibold text-xs px-3 py-1.5 rounded-full shadow',
    labelBefore: 'bg-charcoal/80 text-white backdrop-blur font-semibold text-xs px-3 py-1.5 rounded-full',
    frame: 'rounded-2xl',
  },
  editorial: {
    line: 'bg-white',
    handle: 'bg-navy text-white border border-white/70',
    label: 'bg-white text-navy font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1.5',
    labelBefore: 'bg-navy text-white font-mono text-[10px] tracking-[0.2em] uppercase px-3 py-1.5',
    frame: 'rounded-none',
  },
  dark: {
    line: 'bg-sky shadow-[0_0_18px_4px_rgba(127,162,194,0.75)]',
    handle:
      'bg-navy/60 text-white border border-sky/70 backdrop-blur-md shadow-[0_0_30px_rgba(127,162,194,0.6)]',
    label: 'bg-white/10 text-white border border-white/20 backdrop-blur-md text-xs px-3 py-1.5 rounded-full',
    labelBefore: 'bg-black/40 text-white/80 border border-white/10 backdrop-blur-md text-xs px-3 py-1.5 rounded-full',
    frame: 'rounded-3xl',
  },
} as const

/** Comparador Antes/Después arrastrable (mouse, touch y teclado). */
export default function BeforeAfterSlider({
  image,
  beforeImage,
  beforeFilter = BEFORE_FILTER,
  afterFilter = AFTER_FILTER,
  beforeLabel = 'Antes',
  afterLabel = 'Después',
  alt = 'Local comercial',
  initial = 50,
  introSweep = false,
  variant = 'light',
  className = '',
  aspect = 'aspect-[4/3]',
  overlay,
}: BeforeAfterSliderProps) {
  const ref = useRef<HTMLDivElement>(null)
  const pos = useMotionValue(initial)
  const [value, setValue] = useState(initial)
  const [dragging, setDragging] = useState(false)
  const [touched, setTouched] = useState(false)
  const [failed, setFailed] = useState(false)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const v = VARIANT[variant]

  useMotionValueEvent(pos, 'change', (p) => setValue(Math.round(p)))
  const clip = useTransform(pos, (p) => `inset(0 ${100 - p}% 0 0)`)
  const left = useTransform(pos, (p) => `${p}%`)

  // Reinicia la posición cuando cambia la imagen (cambio de caso)
  useEffect(() => {
    pos.set(initial)
  }, [image, initial, pos])

  useEffect(() => {
    if (!introSweep || !inView || touched) return
    const controls = animate(pos, [initial, 18, 82, initial], { duration: 2.6, ease: 'easeInOut', delay: 0.3 })
    return () => controls.stop()
  }, [introSweep, inView, touched, initial, pos])

  const setFromClientX = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const p = ((clientX - rect.left) / rect.width) * 100
    pos.set(Math.min(100, Math.max(0, p)))
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setTouched(true)
    setDragging(true)
    pos.stop()
    e.currentTarget.setPointerCapture(e.pointerId)
    if (variant === 'dark') {
      const rect = ref.current?.getBoundingClientRect()
      if (rect) {
        const target = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100))
        animate(pos, target, { type: 'spring', stiffness: 400, damping: 40 })
        return
      }
    }
    setFromClientX(e.clientX)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    pos.stop()
    setFromClientX(e.clientX)
  }
  const onPointerUp = () => setDragging(false)

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2
    if (e.key === 'ArrowLeft') pos.set(Math.max(0, pos.get() - step))
    else if (e.key === 'ArrowRight') pos.set(Math.min(100, pos.get() + step))
    else if (e.key === 'Home') pos.set(0)
    else if (e.key === 'End') pos.set(100)
    else return
    e.preventDefault()
    setTouched(true)
  }

  const fallback = (
    <div className="absolute inset-0 bg-gradient-to-br from-steel via-navy to-charcoal" aria-hidden="true" />
  )

  return (
    <div
      ref={ref}
      className={`relative ${aspect} w-full select-none overflow-hidden touch-pan-y ${v.frame} ${
        dragging ? 'cursor-grabbing' : 'cursor-ew-resize'
      } ${className}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* DESPUÉS (fondo) */}
      {failed ? (
        fallback
      ) : (
        <img
          src={image}
          alt={`${alt} — después`}
          draggable={false}
          onError={() => setFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ filter: afterFilter }}
        />
      )}

      {/* ANTES (recortado) */}
      <motion.div className="pointer-events-none absolute inset-0" style={{ clipPath: clip }}>
        {failed ? (
          <div className="absolute inset-0 bg-charcoal" />
        ) : (
          <img
            src={beforeImage ?? image}
            alt={`${alt} — antes`}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ filter: beforeImage ? undefined : beforeFilter }}
          />
        )}
        {/* viñeta y tono amarillento del "antes" */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(20,16,8,0.55)_100%)]" />
      </motion.div>

      {overlay}

      {/* Etiquetas */}
      <span className={`pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4 ${v.labelBefore}`}>{beforeLabel}</span>
      <span className={`pointer-events-none absolute right-3 top-3 sm:right-4 sm:top-4 ${v.label}`}>{afterLabel}</span>

      {/* Línea + manija */}
      <motion.div className="absolute inset-y-0 -translate-x-1/2" style={{ left }}>
        <div className={`absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 ${v.line}`} />
        <div
          role="slider"
          tabIndex={0}
          aria-label="Comparar antes y después"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          onKeyDown={onKeyDown}
          className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full outline-none transition-transform focus-visible:ring-4 focus-visible:ring-sky ${
            dragging ? 'scale-110' : 'scale-100'
          } ${v.handle} ${variant === 'editorial' ? '!rounded-none' : ''}`}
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
