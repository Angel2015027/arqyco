import { useState, type FormEvent } from 'react'
import { mailtoUrl, whatsappUrl } from '../lib/contact'

export type FormErrors<T> = Partial<Record<keyof T, string>>

interface RequestFormOptions<T> {
  createEmpty: () => T
  validate: (data: T) => FormErrors<T>
  buildMessage: (data: T) => string
  subject: string
}

/**
 * Base de los formularios del sitio. Al no existir backend, el envío arma un
 * mensaje y lo abre en WhatsApp, con el correo como alternativa.
 */
export function useRequestForm<T extends object>({ createEmpty, validate, buildMessage, subject }: RequestFormOptions<T>) {
  const [data, setData] = useState<T>(createEmpty)
  const [errors, setErrors] = useState<FormErrors<T>>({})
  const [submitted, setSubmitted] = useState(false)

  const message = buildMessage(data)
  const whatsapp = whatsappUrl(message)

  const set = <K extends keyof T>(key: K, value: T[K]) => {
    setData((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validate(data)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      const form = event.currentTarget
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return
    }
    setSubmitted(true)
    window.open(whatsapp, '_blank', 'noopener,noreferrer')
  }

  const reset = () => {
    setData(createEmpty())
    setErrors({})
    setSubmitted(false)
  }

  return { data, set, errors, submitted, onSubmit, reset, whatsapp, mailto: mailtoUrl(subject, message) }
}
