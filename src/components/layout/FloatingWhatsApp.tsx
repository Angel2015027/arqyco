import { motion } from 'framer-motion'
import WhatsAppIcon from '../shared/WhatsAppIcon'

export default function FloatingWhatsApp({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Cotizar por WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.6, type: 'spring' }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sky to-steel text-navy shadow-[0_0_40px_rgba(127,162,194,0.6)] sm:bottom-6 sm:right-6"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-sky/40 [animation-duration:2.5s] motion-reduce:hidden" />
      <WhatsAppIcon size={26} className="relative" />
    </motion.button>
  )
}
