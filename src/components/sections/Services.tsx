import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { IMAGES, SERVICES } from '../../data/content'
import { serviceQuoteUrl } from '../../lib/contact'
import { inView } from '../../lib/theme'
import GlowCard from '../shared/GlowCard'
import IconBadge from '../shared/IconBadge'
import Section from '../shared/Section'
import SectionHead from '../shared/SectionHead'

const BENTO_LAYOUT = [
  'md:col-span-2 md:row-span-2', // pintura (grande, con imagen)
  'md:col-span-2', // iluminación
  'md:col-span-1', // espejos
  'md:col-span-1', // aire
  'md:col-span-2', // plomería
  'md:col-span-2', // persianas
]

export default function Services() {
  return (
    <Section id="servicios">
      <SectionHead
        eyebrow="Servicios especializados"
        title={
          <>
            Seis disciplinas técnicas. <span className="text-sky">Un solo responsable.</span>
          </>
        }
        sub="Cada intervención se planifica como un proyecto: levantamiento, cronograma fuera de horario comercial, ejecución y entrega documentada."
      />
      <div className="mx-auto mt-16 grid max-w-6xl auto-rows-[minmax(200px,auto)] gap-3 md:grid-cols-4">
        {SERVICES.map((s, i) => {
          const big = i === 0
          return (
            <motion.div key={s.id} {...inView(i * 0.06)} className={BENTO_LAYOUT[i]}>
              <GlowCard className="h-full">
                {big && (
                  <>
                    <img src={IMAGES.racks} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40 transition duration-700 group-hover:scale-105 group-hover:opacity-55" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1726] via-[#0b1726]/60 to-transparent" />
                  </>
                )}
                <div className={`relative flex h-full flex-col p-6 sm:p-7 ${big ? 'justify-end min-h-[360px]' : ''}`}>
                  <div className={`flex items-start justify-between ${big ? 'mb-auto' : ''}`}>
                    <IconBadge icon={s.icon} />
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/60">{s.turnaround}</span>
                  </div>
                  <h3 className={`mt-6 font-display font-semibold text-white ${big ? 'text-3xl' : 'text-xl'}`}>{s.title}</h3>
                  <p className={`mt-2 text-white/60 ${big ? 'max-w-md' : 'text-sm'}`}>{s.description}</p>
                  <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr] max-md:grid-rows-[1fr]">
                    <ul className="flex flex-wrap gap-1.5 overflow-hidden pt-0 transition-all group-hover:pt-4 max-md:pt-4">
                      {s.bullets.map((b) => (
                        <li key={b} className="rounded-full bg-sky/10 px-2.5 py-1 text-xs text-sky">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={serviceQuoteUrl(s.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-white/80 transition hover:text-white"
                  >
                    Solicitar presupuesto <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </GlowCard>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}
