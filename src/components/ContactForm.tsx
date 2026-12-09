import { ErrorSummary, FieldError, FormStatusMessage, Honeypot } from '../core/forms/components'
import type { FieldSpec } from '../core/forms/types'
import { useForm, type FormController } from '../core/forms/useForm'
import { EmailLink, PhoneLink } from '../core/media/links'
import { ORG } from '../data/content'
import { contactForm, type TopicValue } from '../forms'

function Field({ form, field }: { form: FormController; field: FieldSpec }) {
  const mark = field.required ? (
    <span className="text-alert" aria-hidden="true">
      {' '}
      *
    </span>
  ) : (
    <span className="font-normal text-ink-soft"> (vapaaehtoinen)</span>
  )
  const error = <FieldError form={form} name={field.name} className="mt-1.5 text-[0.95rem] font-semibold text-alert" />
  const label = (
    <label htmlFor={form.ids[field.name]} className="font-semibold text-night">
      {field.label}
      {mark}
    </label>
  )
  if (field.type === 'select') {
    return (
      <div>
        {label}
        <select {...form.input(field.name)} className="field-input">
          <option value="">Valitse aihe</option>
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {error}
      </div>
    )
  }
  return (
    <div>
      {label}
      {field.type === 'textarea' ? <textarea {...form.input(field.name)} rows={6} className="field-input" /> : <input {...form.input(field.name)} className="field-input" />}
      {error}
    </div>
  )
}

/**
 * The association's contact form. Delivery comes from the build: a demo sends nothing
 * ("Demoversio – viestiä ei lähetetty."), production uses Apps Script + invisible Turnstile.
 */
export function ContactForm({ topic }: { topic?: TopicValue }) {
  const form = useForm(contactForm, { initialValues: topic ? { aihe: topic } : undefined })
  const [aihe, ...rest] = form.visibleFields
  return (
    <form {...form.formProps} className="space-y-6">
      <ErrorSummary form={form} className="rounded-2xl border-2 border-alert bg-[#fff4f2] p-5 text-alert [&_a]:underline" />
      <p className="text-[0.95rem] text-ink-soft">Tähdellä (*) merkityt kentät ovat pakollisia.</p>
      {aihe ? <Field form={form} field={aihe} /> : null}
      <div className="grid gap-6 sm:grid-cols-2">
        {rest.slice(0, 2).map((field) => (
          <Field key={field.name} form={form} field={field} />
        ))}
      </div>
      {rest.slice(2).map((field) => (
        <Field key={field.name} form={form} field={field} />
      ))}
      <Honeypot form={form} />
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button {...form.submitProps} className="btn btn-blue disabled:opacity-60">
          {form.isSubmitting ? 'Lähetetään…' : 'Lähetä viesti'}
        </button>
      </div>
      <FormStatusMessage form={form} className="rounded-2xl bg-ice p-4 font-semibold text-night empty:hidden" />
      <p className="text-[0.95rem] text-ink-soft">
        Jos lomake ei toimi, lähetä viesti osoitteeseen <EmailLink email={ORG.email} location="form" className="link break-all" />. Kiireellisissä saunan
        teknisissä asioissa soita puheenjohtajalle <PhoneLink phone={ORG.chairPhone} location="form" className="link num" />.
      </p>
    </form>
  )
}
