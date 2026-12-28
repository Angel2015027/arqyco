import { Star } from 'lucide-react'
import { TESTIMONIALS } from '../../data/content'
import { glass } from '../../lib/theme'
import Marquee from '../shared/Marquee'
import SectionHead from '../shared/SectionHead'

/** Reseñas de clientes. No se muestra mientras no haya reseñas reales. */
export default function Testimonials() {
  if (TESTIMONIALS.length === 0) return null
  return (
    <section id="testimonios" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <div className="px-4 sm:px-6">
        <SectionHead eyebrow="Clientes" title="Testimonios de clientes" />
      </div>
      <div className="mt-14">
        <Marquee duration={45} pauseOnHover>
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className={`mr-3 w-[320px] shrink-0 rounded-3xl p-6 sm:w-[380px] ${glass}`}>
              <div className="flex gap-0.5 text-sky">
                {Array.from({ length: t.rating }).map((_, k) => (
                  <Star key={k} size={14} fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-4 text-[15px] leading-relaxed text-white/80">“{t.quote}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky to-steel text-sm font-bold text-navy">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{t.name}</span>
                  <span className="block text-xs text-white/50">
                    {t.role} · {t.store}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
