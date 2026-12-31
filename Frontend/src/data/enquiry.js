import { servicesData } from './servicesData.js'

export const emailAddress = 'muthukumaran.freelance@gmail.com'
export const categories = Object.keys(servicesData)

export function planURL(category, plan) {
  return '/setup?' + new URLSearchParams({ category, plan: plan.title })
}

export function readSelection(search, state) {
  const query = new URLSearchParams(search)
  const category = query.get('category') ?? state?.category
  const title = query.get('plan') ?? state?.plan?.title
  if (!categories.includes(category)) return null
  const plan = servicesData[category].find(item => item.title === title)
  return plan ? { category, plan } : null
}

export function planLabel({ category, plan }) {
  return [category, plan.title, plan.price, plan.subtext].filter(Boolean).join(' ')
}

export const optionalFields = {
  phone: 'Phone',
  businessName: 'Business or organisation',
  businessType: 'Industry',
  domain: 'Domain or current website',
  budget: 'Budget and currency',
  timeline: 'Target launch',
}

export function validateBrief(fields, setup = false) {
  const errors = {}
  const name = fields.name?.trim()
  const email = fields.email?.trim()
  if (!name || name.length > 120) errors.name = 'Enter your name (up to 120 characters).'
  if (!email || email.length > 180 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    errors.email = 'Enter an email address such as name@example.com.'
  }
  if ((!setup && !fields.message?.trim()) || fields.message?.length > 1200) {
    errors.message = 'Describe your project in up to 1,200 characters.'
  }
  if (setup) {
    const phone = fields.phone?.trim()
    if (phone && (!/^\+?[0-9(). -]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, '')) || /^\+0/.test(phone))) {
      errors.phone = 'Use 7–15 digits with an optional + prefix, for example +44 20 7946 0100.'
    }
    for (const key of Object.keys(optionalFields)) {
      if (fields[key]?.length > 120) errors[key] = 'Use up to 120 characters.'
    }
  }
  return errors
}

export function createMessage(fields, selection) {
  const lines = []
  if (selection) {
    lines.push('Website enquiry — ' + planLabel(selection))
    for (const [key, label] of Object.entries(optionalFields)) {
      const value = fields[key]?.trim()
      if (value) lines.push(label + ': ' + value)
    }
  }
  if (fields.message?.trim()) lines.push(fields.message.trim())
  return { name: fields.name.trim(), email: fields.email.trim(), message: lines.join('\n') }
}

export function emailDraft({ name, email, message }, subject = 'Website enquiry') {
  const body = [message, '', name, email].filter(v => v != null).join('\n').trim().replace(/\r?\n/g, '\r\n')
  const href = 'mailto:' + emailAddress + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
  // Long mailto links can be silently truncated by OS handlers.
  return { body, href: href.length <= 1900 ? href : null }
}
