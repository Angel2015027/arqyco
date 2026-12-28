import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../../data/content'
import { ease, glass } from '../../lib/theme'
import Logo from '../shared/Logo'
import WhatsAppIcon from '../shared/WhatsAppIcon'

/** Barra de navegación fija; en pantallas medianas y pequeñas se pliega en un menú. */
export default function Navbar({ onQuote }: { onQuote: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5">
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease }}
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full py-2 pl-4 pr-2 shadow-[0_8px_40px_rgba(0,0,0,0.35)] ${glass} !bg-[#0b1726]/70`}
      >
        <a href="#top" aria-label="Inicio">
          <Logo size={34} />
        </a>
        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-3.5 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onQuote}
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy shadow-[0_0_24px_rgba(127,162,194,0.5)]"
          >
            <WhatsAppIcon size={17} /> <span className="hidden sm:inline">Cotizar</span>
          </motion.button>
          <button onClick={() => setOpen((o) => !o)} className="rounded-full p-2.5 text-white xl:hidden" aria-label="Menú" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className={`mx-auto mt-2 max-w-6xl rounded-3xl p-2 xl:hidden ${glass} !bg-[#0b1726]/90`}
          >
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-white/85 hover:bg-white/10">
                {l.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
