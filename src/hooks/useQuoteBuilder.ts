import { useState } from 'react'
import { QUOTABLES, URGENCY_LABELS, type ServiceId, type Urgency } from '../data/content'
import { whatsappUrl } from '../lib/contact'
import { toggleItem } from '../lib/utils'

function buildMessage(selected: ServiceId[], urgency: Urgency) {
  const names = QUOTABLES.filter((s) => selected.includes(s.id)).map((s) => `• ${s.title}`)
  return [
    'Hola ARQ & Co 👋, quiero una cotización exprés.',
    '',
    names.length ? `Servicios:\n${names.join('\n')}` : 'Servicio: por definir',
    `Prioridad: ${URGENCY_LABELS[urgency]}`,
    '',
    'Puedo enviar fotos del local. ¡Gracias!',
  ].join('\n')
}

/** Lógica del mini-widget de cotización por WhatsApp. */
export function useQuoteBuilder() {
  const [selected, setSelected] = useState<ServiceId[]>([])
  const [urgency, setUrgency] = useState<Urgency>('normal')
  const message = buildMessage(selected, urgency)

  return {
    selected,
    toggle: (id: ServiceId) => setSelected((prev) => toggleItem(prev, id)),
    urgency,
    setUrgency,
    message,
    url: whatsappUrl(message),
  }
}
