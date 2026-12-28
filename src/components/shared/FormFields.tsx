import type { ComponentProps, ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

interface FieldProps {
  label: string
  error?: string
}

const control = (error?: string) =>
  `mt-1.5 w-full rounded-2xl border bg-white/5 px-4 py-3.5 text-white outline-none transition placeholder:text-white/30 focus:border-sky focus:bg-white/10 focus:shadow-[0_0_0_4px_rgba(127,162,194,0.15)] ${
    error ? 'border-red-400/70' : 'border-white/10'
  }`

export function FieldError({ children }: { children?: string }) {
  return children ? (
    <span role="alert" className="mt-1 block text-xs text-red-300">
      {children}
    </span>
  ) : null
}

function Field({ label, error, children }: FieldProps & { children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm text-white/70">{label}</span>
      {children}
      <FieldError>{error}</FieldError>
    </label>
  )
}

export function TextField({ label, error, ...input }: FieldProps & ComponentProps<'input'>) {
  return (
    <Field label={label} error={error}>
      <input {...input} aria-invalid={!!error} className={`dark-date ${control(error)}`} />
    </Field>
  )
}

export function TextAreaField({ label, error, ...textarea }: FieldProps & ComponentProps<'textarea'>) {
  return (
    <Field label={label} error={error}>
      <textarea {...textarea} aria-invalid={!!error} className={control(error)} />
    </Field>
  )
}

export function SelectField({ label, error, options, ...select }: FieldProps & ComponentProps<'select'> & { options: string[] }) {
  return (
    <Field label={label} error={error}>
      <select {...select} aria-invalid={!!error} className={`${control(error)} [&>option]:bg-navy`}>
        <option value="">Seleccionar</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Field>
  )
}

/** Agrupa controles que no son un único input (selectores, fotos…). */
export function FieldGroup({ label, error, children }: FieldProps & { children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm text-white/70">{label}</legend>
      {children}
      <FieldError>{error}</FieldError>
    </fieldset>
  )
}

export function SubmitButton({ children }: { children: ReactNode }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type="submit"
      className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 font-display font-semibold text-navy shadow-[0_0_30px_rgba(127,162,194,0.4)]"
    >
      {children} <ArrowRight size={18} className="transition group-hover:translate-x-1" />
    </motion.button>
  )
}
