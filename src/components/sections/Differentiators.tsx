import { motion } from 'framer-motion'
import { DIFFERENTIATORS } from '../../data/content'
import { inView } from '../../lib/theme'
import GlowCard from '../shared/GlowCard'
import IconBadge from '../shared/IconBadge'
import Section from '../shared/Section'
import SectionHead from '../shared/SectionHead'
import ProcessTimeline from './ProcessTimeline'

export default function Differentiators() {
  return (
    <Section id="diferenciadores">
      <SectionHead
        eyebrow="Protocolo ARQ & Co"
        title={
          <>
            Tres estándares <span className="text-sky">no negociables</span> en cada intervención.
          </>
        }
      />
      <div className="mx-auto mt-16 grid max-w-6xl gap-3 md:grid-cols-3">
        {DIFFERENTIATORS.map((d, i) => (
          <motion.div key={d.key} {...inView(i * 0.1)}>
            <GlowCard className="h-full p-7">
              <div className="flex items-start justify-between">
                <IconBadge icon={d.icon} />
                <span className="text-xs text-white/40">Estándar 0{i + 1}</span>
              </div>
              <h3 className="mt-8 font-display text-xl font-semibold text-white">{d.title}</h3>
              <p className="mt-3 leading-relaxed text-white/60">{d.description}</p>
            </GlowCard>
          </motion.div>
        ))}
      </div>
      <ProcessTimeline />
    </Section>
  )
}
