import { site } from '../config/site'

// Form integration layer. Every form (contact, request service) goes through submitForm(), so connecting a
// real submission service later only means setting site.forms.endpoint (or editing this one file).
export const getSubmissionMode = () => (site.forms.endpoint ? 'endpoint' : site.email ? 'mailto' : 'demo')

export const buildSummary = (title, rows) =>
  [title, '', ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join('\n')

/**
 * @param {{ type: string, subject: string, fields: object, summary: string, language: string }} args
 * @returns {Promise<{ mode: 'sent' | 'mailto' | 'demo', mailto?: string }>}
 */
export async function submitForm({ type, subject, fields, summary, language }) {
  const mode = getSubmissionMode()
  if (mode === 'endpoint') {
    const res = await fetch(site.forms.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ formType: type, language, submittedAt: new Date().toISOString(), ...fields }),
    })
    if (!res.ok) throw new Error(`Submission failed (${res.status})`)
    return { mode: 'sent' }
  }
  if (mode === 'mailto') {
    return { mode: 'mailto', mailto: `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}` }
  }
  await new Promise((resolve) => setTimeout(resolve, 800)) // demo mode: nothing is transmitted
  return { mode: 'demo' }
}
