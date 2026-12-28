import { STORE_TYPES } from '../../data/content'
import { useTicketForm } from '../../hooks/useTicketForm'
import { firstName, todayISO, toggleItem } from '../../lib/utils'
import ContactLinks from '../shared/ContactLinks'
import { FieldGroup, SelectField, SubmitButton, TextAreaField, TextField } from '../shared/FormFields'
import PhotoUploader from '../shared/PhotoUploader'
import { ServicePicker, UrgencyPicker } from '../shared/QuotePickers'
import RequestSuccess from '../shared/RequestSuccess'
import SharePhotos from '../shared/SharePhotos'
import SplitPanel from '../shared/SplitPanel'

const STEPS = [
  'Completa los datos y agrega fotografías del espacio.',
  'Se abre WhatsApp con tu ticket ya redactado: solo presiona enviar.',
  'Adjunta las fotografías en ese mismo chat.',
]

function TicketSteps() {
  return (
    <ol className="mb-8 space-y-4">
      {STEPS.map((step, i) => (
        <li key={step} className="flex items-start gap-3 text-white/75">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-sky/50 font-display text-xs font-semibold text-sky">
            {i + 1}
          </span>
          {step}
        </li>
      ))}
    </ol>
  )
}

/** Aviso de atención: datos para cotizar + fotografías del espacio. */
export default function Ticket() {
  const { data, set, errors, photos, ...form } = useTicketForm()

  return (
    <SplitPanel
      id="ticket"
      eyebrow="Ticket de atención"
      title={
        <>
          Cuéntanos qué pasa. <span className="text-sky">Nosotros lo atendemos.</span>
        </>
      }
      intro="Crea un ticket para avisarnos que tu local necesita atención y recibir tu cotización."
      aside={
        <>
          <TicketSteps />
          <ContactLinks />
        </>
      }
    >
      {form.submitted ? (
        <RequestSuccess
          title={`¡Listo, ${firstName(data.name)}!`}
          whatsapp={form.whatsapp}
          mailto={form.mailto}
          resetLabel="Crear otro ticket"
          onReset={form.reset}
        >
          <p>
            Preparamos tu ticket <strong className="text-white">{data.reference}</strong>. Envía el mensaje en WhatsApp para que lo recibamos.
          </p>
          <SharePhotos photos={photos.items} />
        </RequestSuccess>
      ) : (
        <form onSubmit={form.onSubmit} noValidate className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Nombre completo" autoComplete="name" placeholder="Nombre y apellido" value={data.name} error={errors.name} onChange={(e) => set('name', e.target.value)} />
            <TextField label="Teléfono" type="tel" autoComplete="tel" placeholder="0000-0000" value={data.phone} error={errors.phone} onChange={(e) => set('phone', e.target.value)} />
            <SelectField label="Tipo de local" options={STORE_TYPES} value={data.storeType} error={errors.storeType} onChange={(e) => set('storeType', e.target.value)} />
            <TextField label="Fecha preferida (opcional)" type="date" min={todayISO()} value={data.date} onChange={(e) => set('date', e.target.value)} />
          </div>
          <FieldGroup label="Servicios requeridos" error={errors.services}>
            <ServicePicker selected={data.services} invalid={!!errors.services} onToggle={(id) => set('services', toggleItem(data.services, id))} />
          </FieldGroup>
          <FieldGroup label="Prioridad">
            <UrgencyPicker value={data.urgency} onChange={(urgency) => set('urgency', urgency)} />
          </FieldGroup>
          <TextAreaField
            label="¿Qué necesitas?"
            rows={4}
            maxLength={600}
            placeholder="Describe el problema o el trabajo que deseas"
            value={data.description}
            error={errors.description}
            onChange={(e) => set('description', e.target.value)}
          />
          <FieldGroup label="Fotografías del espacio (opcional)">
            <PhotoUploader photos={photos} />
          </FieldGroup>
          <SubmitButton>Crear ticket</SubmitButton>
        </form>
      )}
    </SplitPanel>
  )
}
