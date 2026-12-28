/** Curva de animación común a todo el sitio. */
export const ease = [0.16, 1, 0.3, 1] as const

/** Props de framer-motion para revelar un bloque al entrar en pantalla. */
export const inView = (delay = 0) =>
  ({
    initial: { opacity: 0, y: 28, filter: 'blur(6px)' },
    whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.8, ease, delay },
  }) as const

/** Superficie translúcida base (glassmorphism). */
export const glass = 'border border-white/10 bg-white/[0.04] backdrop-blur-xl'
