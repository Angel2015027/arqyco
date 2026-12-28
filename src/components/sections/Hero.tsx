import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from 'framer-motion'
import { Phone, Ticket } from 'lucide-react'
import { BRAND, DIFFERENTIATORS, IMAGES } from '../../data/content'
import { phoneUrl } from '../../lib/contact'
import { ease, glass } from '../../lib/theme'
import Eyebrow from '../shared/Eyebrow'
import GlowButton from '../shared/GlowButton'
import WhatsAppIcon from '../shared/WhatsAppIcon'

const HEADLINE = 'Mantenimiento con precisión de arquitecto, para tiendas que no pueden detenerse.'.split(' ')
const HIGHLIGHTED = new Set(['precisión', 'de', 'arquitecto,'])

export default function Hero({ onQuote }: { onQuote: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const mx = useMotionValue(50)
  const my = useMotionValue(40)
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${mx}% ${my}%, rgba(59,98,133,0.45), transparent 60%)`
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120])

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 100)
        my.set(((e.clientY - r.top) / r.height) * 100)
      }}
      className="noise relative overflow-hidden pb-16 pt-32 sm:pt-40"
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(59,98,133,0.55),transparent)] blur-2xl" />

      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Eyebrow>Facility Management · Retail · {BRAND.city}</Eyebrow>
        </motion.div>
        <h1 className="mx-auto mt-7 max-w-5xl font-display text-[2.4rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
          {HEADLINE.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.05 }}
              className={`mr-[0.22em] inline-block ${HIGHLIGHTED.has(w) ? 'bg-gradient-to-r from-sky via-white to-sky bg-clip-text text-transparent' : ''}`}
            >
              {w}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mx-auto mt-7 max-w-2xl text-lg text-white/65 sm:text-xl"
        >
          Gestionamos pintura, iluminación, electricidad, climatización y montaje en boutiques y locales comerciales con un
          protocolo técnico: presupuesto en menos de 24 horas, limpieza quirúrgica al terminar y garantía firmada.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05 }}
          className="mt-7 flex flex-wrap justify-center gap-2"
        >
          {DIFFERENTIATORS.map(({ key, icon: Icon, short }) => (
            <span key={key} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/85 ${glass}`}>
              <Icon size={15} className="text-sky" /> {short}
            </span>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <GlowButton onClick={onQuote}>
            <WhatsAppIcon size={20} /> Cotizar por WhatsApp
          </GlowButton>
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#ticket"
            className={`inline-flex items-center gap-2 rounded-full px-7 py-4 font-display font-medium text-white transition hover:bg-white/10 ${glass}`}
          >
            <Ticket size={19} /> Crear ticket de atención
          </motion.a>
        </motion.div>
      </div>

      {/* Visual bento del hero */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 1.1, ease }}
        className="relative mx-auto mt-16 grid max-w-6xl grid-cols-6 gap-3 px-4 sm:px-6"
      >
        <div className="relative col-span-6 h-[300px] overflow-hidden rounded-3xl border border-white/10 sm:h-[420px] md:col-span-4">
          <motion.img style={{ y: imgY }} src={IMAGES.warmRacks} alt="Boutique iluminada" className="absolute inset-0 h-[120%] w-full -translate-y-[10%] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111924] via-transparent to-transparent" />
          <div className={`absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl p-4 ${glass} !bg-black/30`}>
            <div className="text-left">
              <p className="text-xs text-sky">Ficha técnica · muestra</p>
              <p className="font-display font-semibold text-white">Ejecución: 2 noches · Cierre: 0 h</p>
            </div>
            <div className="hidden items-center gap-1 sm:flex">
              {[0, 1, 2, 3].map((i) => (
                <motion.span
                  key={i}
                  className="h-6 w-1.5 rounded-full bg-sky"
                  animate={{ scaleY: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="col-span-6 grid grid-cols-2 gap-3 md:col-span-2 md:grid-cols-1">
          <motion.a
            href={phoneUrl}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className={`flex flex-col justify-between rounded-3xl p-5 text-left ${glass} bg-gradient-to-br from-steel/40 to-transparent`}
          >
            <Phone className="text-sky" />
            <span className="mt-6 block">
              <span className="block font-display text-lg font-semibold text-white sm:text-2xl">{BRAND.phoneDisplay}</span>
              <span className="text-sm text-white/60">Respuesta inmediata</span>
            </span>
          </motion.a>
          <a href="#contacto" className="group relative overflow-hidden rounded-3xl border border-white/10">
            <img src={IMAGES.shopper} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-t from-navy/90 to-transparent" />
            <span className="relative flex h-full min-h-[150px] flex-col justify-end p-5 text-left">
              <span className="text-sm text-white/70">Evaluación en sitio</span>
              <span className="font-display text-lg font-semibold text-white">Agendar visita técnica</span>
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  )
}
