import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createMessage, optionalFields, validateBrief } from '../data/enquiry'
import { Arrow } from './NaveBar'
import Draft from './Draft'

export default function EnquiryForm({ brief, setBrief, selection, confirmed, submitEnquiry }) {
  const [errors, setErrors] = useState({})
  const [stage, setStage] = useState('editing')
  const [showExtras, setShowExtras] = useState(() => Object.keys(optionalFields).some(key => brief[key]))
  const request = useRef(null)
  const navigate = useNavigate()
  const direct = Boolean(selection && submitEnquiry)
  const sending = stage === 'sending'
  const failed = stage === 'error'
  const prefix = selection ? 'plan-' : 'contact-'

  useEffect(() => () => {
    request.current?.abort()
    request.current = null
  }, [])

  function change(event) {
    const { name, value } = event.target
    setBrief(previous => ({ ...previous, [name]: value }))
    setErrors(previous => ({ ...previous, [name]: null }))
    setStage('editing')
  }

  function field(name, label, props = {}) {
    const Control = name === 'message' ? 'textarea' : 'input'
    const id = prefix + name
    return (
      <div key={name} className="brief-field">
        <label htmlFor={id}>{label}</label>
        <Control id={id} name={name} value={brief[name] ?? ''} onChange={change}
          disabled={sending} maxLength={120} aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? id + '-error' : undefined} {...props} />
        {errors[name] && <span className="brief-error" id={id + '-error'}>{errors[name]}</span>}
      </div>
    )
  }

  async function submit(event) {
    event.preventDefault()
    if (request.current) return
    const invalid = validateBrief(brief, Boolean(selection))
    setErrors(invalid)
    const first = Object.keys(invalid)[0]
    if (first) {
      const input = event.currentTarget.elements.namedItem(first)
      const optional = input.closest('details')
      if (optional) optional.open = true
      input.focus()
      return
    }
    if (!direct) {
      setStage('draft')
      return
    }
    const controller = new AbortController()
    request.current = controller
    const timeout = setTimeout(() => controller.abort(), 12000)
    setStage('sending')
    try {
      const id = await submitEnquiry(createMessage(brief, selection), controller.signal)
      if (request.current === controller) {
        confirmed(id)
        navigate('/success', { replace: true, state: { submitted: true } })
      }
    } catch {
      if (request.current === controller) setStage('error')
    } finally {
      clearTimeout(timeout)
      request.current = null
    }
  }

  return (
    <form className="contact-form" noValidate onSubmit={submit}>
      {selection && <h2>Your details</h2>}
      {field('name', 'Your name', { autoComplete: 'name', required: true })}
      {field('email', 'Email address', { type: 'email', autoComplete: 'email', required: true, maxLength: 180, placeholder: 'you@example.com' })}
      {field('message', 'Project brief' + (selection ? ' (optional)' : ''), {
        rows: 4, maxLength: 1200, required: !selection,
        placeholder: 'What would you like to build? Who will use it?',
      })}
      {selection && (
        <details className="brief-extras" open={showExtras} onToggle={event => setShowExtras(event.currentTarget.open)}>
          <summary>More project details (optional)</summary>
          {field('phone', optionalFields.phone, { type: 'tel', autoComplete: 'tel', placeholder: '+44 20 7946 0100', maxLength: 32 })}
          {field('businessName', optionalFields.businessName, { autoComplete: 'organization' })}
          {field('businessType', optionalFields.businessType)}
          {field('domain', optionalFields.domain, { placeholder: 'example.com or undecided' })}
          {field('budget', optionalFields.budget)}
          {field('timeline', optionalFields.timeline)}
        </details>
      )}
      {selection && <p className="brief-selection">{selection.category} · {selection.plan.title} · {selection.plan.price} {selection.plan.subtext}</p>}
      <p className="brief-note">{direct
        ? 'This sends your details to Muthu’s website for storage. No payment is collected here.'
        : 'Prepare a draft here, then send it from your email app. This form does not send anything automatically.'}</p>
      {failed && <p role="alert" className="brief-error">I couldn’t confirm receipt. Check before retrying to avoid a duplicate, or use the email draft below.</p>}
      {stage !== 'draft' && <button className="folio-button" disabled={sending} type="submit">
        {sending ? 'Sending…' : failed ? 'Try again' : direct ? 'Send enquiry' : 'Prepare email draft'} <Arrow />
      </button>}
      {(failed || stage === 'draft') && <Draft payload={createMessage(brief, selection)} />}
    </form>
  )
}
