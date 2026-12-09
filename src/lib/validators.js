// Each validator returns an error key (looked up under forms.errors.*) or '' when valid.
export const required = (v) => (String(v ?? '').trim() ? '' : 'required')
export const email = (v) => (!String(v).trim() ? 'required' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim()) ? '' : 'email')
export const phone = (v) => {
  const s = String(v).trim()
  if (!s) return 'required'
  const digits = s.replace(/\D/g, '')
  return /^[+()\d][\d\s().-]*$/.test(s) && digits.length >= 7 && digits.length <= 15 ? '' : 'phone'
}
export const minLength = (n) => (v) => (!String(v).trim() ? 'required' : String(v).trim().length >= n ? '' : 'short')
export const futureDate = (v) => {
  if (!v) return 'required'
  const d = new Date(`${v}T00:00:00`)
  const today = new Date(); today.setHours(0, 0, 0, 0)
  return Number.isNaN(d.getTime()) || d < today ? 'pastDate' : ''
}
export const runRules = (values, rules) =>
  Object.fromEntries(Object.entries(rules).map(([k, rule]) => [k, rule(values[k])]).filter(([, e]) => e))
