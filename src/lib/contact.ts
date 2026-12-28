import { BRAND } from '../data/content'

export const phoneUrl = `tel:+${BRAND.whatsappNumber}`

export function whatsappUrl(message: string) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function mailtoUrl(subject = '', body = '') {
  const query = Object.entries({ subject, body })
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&')
  return `mailto:${BRAND.email}${query && `?${query}`}`
}

/** Mensaje de cotización para un servicio concreto. */
export const serviceQuoteUrl = (title: string) => whatsappUrl(`Hola ARQ & Co, quiero cotizar: ${title}.`)
