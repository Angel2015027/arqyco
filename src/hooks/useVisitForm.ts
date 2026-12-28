import { useRequestForm, type FormErrors } from './useRequestForm'

interface VisitFormData {
  name: string
  storeType: string
  service: string
  date: string
}

const createEmpty = (): VisitFormData => ({ name: '', storeType: '', service: '', date: '' })

function validate(d: VisitFormData) {
  const errors: FormErrors<VisitFormData> = {}
  if (d.name.trim().length < 2) errors.name = 'Escribe tu nombre'
  if (!d.storeType) errors.storeType = 'Selecciona el tipo de local'
  if (!d.service) errors.service = 'Selecciona un servicio'
  if (!d.date) errors.date = 'Elige una fecha'
  return errors
}

const buildMessage = (d: VisitFormData) =>
  [
    'Hola ARQ & Co, quiero agendar una visita técnica de evaluación.',
    '',
    `Nombre: ${d.name}`,
    `Tipo de local: ${d.storeType}`,
    `Servicio requerido: ${d.service}`,
    `Fecha preferida: ${d.date}`,
  ].join('\n')

/** Formulario de visita técnica. */
export const useVisitForm = () =>
  useRequestForm({ createEmpty, validate, buildMessage, subject: 'Solicitud de visita técnica — ARQ & Co' })
