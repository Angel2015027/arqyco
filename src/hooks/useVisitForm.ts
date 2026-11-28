import { useState, type FormEvent } from 'react'
import { BRAND, whatsappUrl } from '../data/content'

export interface VisitFormData {
  name: string
  storeType: string
  service: string
  date: string
}

const EMPTY: VisitFormData = { name: '', storeType: '', service: '', date: '' }

export function todayISO() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

function buildMessage(d: VisitFormData) {
  return [
    'Hola ARQ & Co, quiero agendar una visita técnica de evaluación.',
    '',
    `Nombre: ${d.name}`,
    `Tipo de local: ${d.storeType}`,
    `Servicio requerido: ${d.service}`,
    `Fecha preferida: ${d.date}`,
  ].join('\n')
}

/**
 * Formulario de visita técnica. En este prototipo, al enviar se arma un mensaje
 * de WhatsApp con los datos (y se ofrece la alternativa por correo).
 * TODO: conectar a backend / CRM / Google Forms cuando esté definido.
 */
export function useVisitForm() {
  const [data, setData] = useState<VisitFormData>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof VisitFormData, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  const set = (key: keyof VisitFormData) => (value: string) => {
    setData((d) => ({ ...d, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = () => {
    const e: typeof errors = {}
    if (data.name.trim().length < 2) e.name = 'Escribe tu nombre'
    if (!data.storeType) e.storeType = 'Selecciona el tipo de local'
    if (!data.service) e.service = 'Selecciona un servicio'
    if (!data.date) e.date = 'Elige una fecha'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setSubmitted(true)
    window.open(whatsappUrl(buildMessage(data)), '_blank', 'noopener,noreferrer')
  }

  const reset = () => {
    setData(EMPTY)
    setSubmitted(false)
  }

  const mailto = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    'Solicitud de visita técnica — ARQ & Co',
  )}&body=${encodeURIComponent(buildMessage(data))}`

  return { data, set, errors, submitted, onSubmit, reset, mailto, whatsapp: whatsappUrl(buildMessage(data)) }
}
