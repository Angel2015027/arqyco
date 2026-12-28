import { BRAND, NAV_LINKS, QUOTABLES } from '../../data/content'
import { mailtoUrl, phoneUrl } from '../../lib/contact'
import Logo from '../shared/Logo'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 pb-24 pt-12 text-sm text-white/55 sm:px-6 sm:pb-12">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1.6fr_0.8fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs">Mantenimiento · Adecuaciones · Retail</p>
        </div>
        <div>
          <p className="text-sky">Disciplinas</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {QUOTABLES.map((s) => (
              <li key={s.id}>{s.short}</li>
            ))}
          </ul>
        </div>
        <nav aria-label="Secciones">
          <p className="text-sky">Secciones</p>
          <ul className="mt-3 space-y-1.5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <address className="not-italic">
          <p className="text-sky">Contacto</p>
          <a href={phoneUrl} className="mt-3 block hover:text-white">
            {BRAND.phoneDisplay}
          </a>
          <a href={mailtoUrl()} className="mt-1.5 block break-all hover:text-white">
            {BRAND.email}
          </a>
          <p className="mt-1.5">{BRAND.city}</p>
          <p className="mt-1.5">{BRAND.hours}</p>
        </address>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs text-white/40">
        © {YEAR} {BRAND.name}
      </p>
    </footer>
  )
}
