import { QUOTABLES, URGENCY_LABELS, type ServiceId, type Urgency } from '../data/content'
import { todayISO } from '../lib/utils'
import { usePhotoUpload } from './usePhotoUpload'
import { useRequestForm, type FormErrors } from './useRequestForm'

interface TicketFormData {
  reference: string
  name: string
  phone: string
  storeType: string
  services: ServiceId[]
  urgency: Urgency
  date: string
  description: string
}

/** Referencia legible para identificar el ticket en la conversación (p. ej. ARQ-20260131-K7F2). */
function createReference() {
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0')
  return `ARQ-${todayISO().replaceAll('-', '')}-${suffix}`
}

const createEmpty = (): TicketFormData => ({
  reference: createReference(),
  name: '',
  phone: '',
  storeType: '',
  services: [],
  urgency: 'normal',
  date: '',
  description: '',
})

function validate(d: TicketFormData) {
  const errors: FormErrors<TicketFormData> = {}
  if (d.name.trim().length < 2) errors.name = 'Escribe tu nombre'
  if (d.phone.replace(/\D/g, '').length < 8) errors.phone = 'Escribe un teléfono de al menos 8 dígitos'
  if (!d.storeType) errors.storeType = 'Selecciona el tipo de local'
  if (d.services.length === 0) errors.services = 'Selecciona al menos un servicio'
  if (d.description.trim().length < 10) errors.description = 'Cuéntanos brevemente qué necesitas'
  return errors
}

function buildMessage(d: TicketFormData, photoCount: number) {
  const services = QUOTABLES.filter((s) => d.services.includes(s.id)).map((s) => `• ${s.title}`)
  return [
    `Hola ARQ & Co, quiero abrir el ticket ${d.reference}.`,
    '',
    `Nombre: ${d.name}`,
    `Teléfono: ${d.phone}`,
    `Tipo de local: ${d.storeType}`,
    `Prioridad: ${URGENCY_LABELS[d.urgency]}`,
    ...(d.date ? [`Fecha preferida: ${d.date}`] : []),
    '',
    'Servicios:',
    ...services,
    '',
    `Detalle: ${d.description.trim()}`,
    ...(photoCount > 0 ? ['', `Fotografías por adjuntar: ${photoCount}`] : []),
  ].join('\n')
}

/** Ticket de atención: datos para cotizar + fotografías del espacio. */
export function useTicketForm() {
  const photos = usePhotoUpload()
  const form = useRequestForm({
    createEmpty,
    validate,
    buildMessage: (data) => buildMessage(data, photos.items.length),
    subject: 'Ticket de atención — ARQ & Co',
  })

  const reset = () => {
    form.reset()
    photos.clear()
  }

  return { ...form, reset, photos }
}
