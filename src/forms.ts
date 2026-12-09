/**
 * PROJECT FORM REGISTRY – the forms whose payload a backend receives, by form id.
 * apps-script/Site.js mirrors the fields of `contact` (apps-script/site-sync.test.ts checks it).
 *
 * The topics are the association's own ("Asiani koskee") from its current contact form, plus
 * reports of inappropriate behaviour, which the November 2026 members' letter asks people to send
 * through the form. Membership applications are NOT sent here: they go to the association's member
 * register (Flomembers), linked on the membership page.
 */
import type { FormSpec } from './core/forms/types'

export const topics = [
  { value: 'jasenasiat', label: 'Jäsenasiat' },
  { value: 'ranneke', label: 'Jäsenranneke' },
  { value: 'avain', label: 'Saunan avain' },
  { value: 'tekniset', label: 'Saunan tekniset asiat (kiireelliset asiat puhelimitse)' },
  { value: 'hallinto', label: 'Seuran hallinto' },
  { value: 'raha', label: 'Raha-asiat ja laskut' },
  { value: 'viestinta', label: 'Viestintä ja some' },
  { value: 'palaute', label: 'Palaute tai ilmoitus epäasiallisesta käytöksestä' },
  { value: 'muu', label: 'Muu asia' },
] as const

export type TopicValue = (typeof topics)[number]['value']

export const contactForm: FormSpec = {
  id: 'contact',
  fields: [
    { name: 'aihe', label: 'Mitä asiasi koskee?', type: 'select', required: true, options: topics },
    { name: 'name', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'email', label: 'Sähköposti', type: 'email', required: true, maxLength: 120, autoComplete: 'email' },
    { name: 'phone', label: 'Puhelinnumero', type: 'tel', maxLength: 30, autoComplete: 'tel' },
    { name: 'message', label: 'Viesti', type: 'textarea', required: true, minLength: 10, maxLength: 2000 },
  ],
}

export const forms: Record<string, FormSpec> = {
  contact: contactForm,
}
