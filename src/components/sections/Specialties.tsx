import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { SPECIALTIES } from '../../data/content'
import { serviceQuoteUrl } from '../../lib/contact'
import { inView } from '../../lib/theme'
import GlowCard from '../shared/GlowCard'
import IconBadge from '../shared/IconBadge'
import Section from '../shared/Section'
import SectionHead from '../shared/SectionHead'

export default function Specialties() {
  return (
    <Section id="especialidades">
      <SectionHead
        eyebrow="Mobiliario e iluminación"
        title={
          <>
            Reparamos tu mobiliario. <span className="text-sky">Diseñamos tu iluminación.</span>
          </>
        }
      />
      <div className="mx-auto mt-16 grid max-w-6xl gap-3 md:grid-cols-2">
        {SPECIALTIES.map((s, i) => (
          <motion.div key={s.id} {...inView(i * 0.1)}>
            <GlowCard className="h-full">
              <div className="relative h-56 overflow-hidden sm:h-64">
                <img src={s.image} alt="" loading="lazy" className="h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111d2b] to-transparent" />
                <span className="absolute right-5 top-5 rounded-full bg-sky px-3.5 py-1.5 text-xs font-semibold text-navy">{s.badge}</span>
              </div>
              <div className="relative -mt-6 p-6 pt-0 sm:p-8 sm:pt-0">
                <IconBadge icon={s.icon} />
                <h3 className="mt-5 font-display text-2xl font-semibold text-white">{s.title}</h3>
                <p className="mt-3 text-white/65">{s.description}</p>
                <ul className="mt-5 space-y-2.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-white/75">
                      <CheckCircle2 size={16} className="shrink-0 text-sky" /> {b}
                    </li>
                  ))}
                </ul>
                <a
                  href={serviceQuoteUrl(s.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white/80 transition hover:text-white"
                >
                  Solicitar presupuesto <ArrowUpRight size={15} />
                </a>
              </div>
            </GlowCard>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
