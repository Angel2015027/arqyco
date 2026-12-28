import { QUOTABLES, STORE_TYPES } from '../../data/content'
import { useVisitForm } from '../../hooks/useVisitForm'
import { firstName, todayISO } from '../../lib/utils'
import ContactLinks from '../shared/ContactLinks'
import { SelectField, SubmitButton, TextField } from '../shared/FormFields'
import GlowButton from '../shared/GlowButton'
import RequestSuccess from '../shared/RequestSuccess'
import SplitPanel from '../shared/SplitPanel'
import WhatsAppIcon from '../shared/WhatsAppIcon'

const SERVICE_OPTIONS = [...QUOTABLES.map((s) => s.title), 'Varios / diagnóstico general']

export default function Contact({ onQuote }: { onQuote: () => void }) {
  const { data, set, errors, ...form } = useVisitForm()

  return (
    <SplitPanel
      id="contacto"
      eyebrow="Solicitud de visita técnica"
      title={
        <>
          Evaluemos tu local <span className="text-sky">en sitio.</span>
        </>
      }
      intro="Un técnico levanta medidas, diagnostica y documenta. Recibes un presupuesto por partidas en menos de 24 horas."
      aside={
        <>
          <GlowButton onClick={onQuote}>
            <WhatsAppIcon size={20} /> Cotizar por WhatsApp
          </GlowButton>
          <div className="mt-8">
            <ContactLinks />
          </div>
        </>
      }
    >
      {form.submitted ? (
        <RequestSuccess
          title={`Gracias, ${firstName(data.name)}.`}
          whatsapp={form.whatsapp}
          mailto={form.mailto}
          resetLabel="Nueva solicitud"
          onReset={form.reset}
        >
          Abrimos WhatsApp con tu solicitud. Si prefieres, envíala por correo y te confirmamos fecha y hora.
        </RequestSuccess>
      ) : (
        <form onSubmit={form.onSubmit} noValidate className="space-y-5">
          <TextField label="Nombre completo" autoComplete="name" placeholder="Nombre y apellido" value={data.name} error={errors.name} onChange={(e) => set('name', e.target.value)} />
          <SelectField label="Tipo de local" options={STORE_TYPES} value={data.storeType} error={errors.storeType} onChange={(e) => set('storeType', e.target.value)} />
          <SelectField label="Servicio requerido" options={SERVICE_OPTIONS} value={data.service} error={errors.service} onChange={(e) => set('service', e.target.value)} />
          <TextField label="Fecha preferida" type="date" min={todayISO()} value={data.date} error={errors.date} onChange={(e) => set('date', e.target.value)} />
          <SubmitButton>Agendar visita técnica</SubmitButton>
          <p className="text-center text-xs text-white/50">Confirmación en &lt; 2 h hábiles</p>
        </form>
      )}
    </SplitPanel>
  )
}
