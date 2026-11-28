import { useMemo, useState } from 'react'
import { SERVICES, type ServiceId, whatsappUrl } from '../data/content'

export type Urgency = 'normal' | 'semana' | 'urgente'

export const URGENCY_LABELS: Record<Urgency, string> = {
  normal: 'Planificado',
  semana: 'Esta semana',
  urgente: 'Urgente (24 h)',
}

/** Lógica compartida del mini-widget de cotización por WhatsApp. */
export function useQuoteBuilder(initial: ServiceId[] = []) {
  const [selected, setSelected] = useState<ServiceId[]>(initial)
  const [urgency, setUrgency] = useState<Urgency>('normal')
  const [storeType, setStoreType] = useState('')

  const toggle = (id: ServiceId) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))

  const message = useMemo(() => {
    const names = SERVICES.filter((s) => selected.includes(s.id)).map((s) => `• ${s.title}`)
    const lines = [
      'Hola ARQ & Co 👋, quiero una cotización exprés.',
      '',
      names.length ? `Servicios:\n${names.join('\n')}` : 'Servicio: por definir',
      storeType ? `Tipo de local: ${storeType}` : '',
      `Prioridad: ${URGENCY_LABELS[urgency]}`,
      '',
      'Puedo enviar fotos del local. ¡Gracias!',
    ]
    return lines.filter((l, i, arr) => !(l === '' && arr[i - 1] === '')).join('\n')
  }, [selected, urgency, storeType])

  return {
    selected,
    toggle,
    urgency,
    setUrgency,
    storeType,
    setStoreType,
    message,
    url: whatsappUrl(message),
  }
}
