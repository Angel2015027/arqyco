import { Mail, Phone } from 'lucide-react'
import { BRAND } from '../../data/content'
import { mailtoUrl, phoneUrl } from '../../lib/contact'

const LINKS = [
  { label: 'Teléfono y WhatsApp', value: BRAND.phoneDisplay, href: phoneUrl, icon: Phone },
  { label: 'Correo', value: BRAND.email, href: mailtoUrl(), icon: Mail },
]

/** Teléfono y correo del negocio, en formato de lista. */
export default function ContactLinks() {
  return (
    <ul className="divide-y divide-white/10 border-y border-white/10">
      {LINKS.map(({ label, value, href, icon: Icon }) => (
        <li key={label}>
          <a href={href} className="group flex items-center justify-between gap-4 py-4">
            <span className="min-w-0">
              <span className="block text-xs text-sky">{label}</span>
              <span className="mt-0.5 block break-all font-display text-lg text-white">{value}</span>
            </span>
            <Icon size={20} className="shrink-0 text-sky transition group-hover:scale-110" />
          </a>
        </li>
      ))}
    </ul>
  )
}
