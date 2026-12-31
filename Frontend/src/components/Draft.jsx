import { useEffect, useRef, useState } from 'react'
import { emailAddress, emailDraft } from '../data/enquiry'
import { Arrow } from './NaveBar'

export default function Draft({ payload, subject }) {
  const { body, href } = emailDraft(payload, subject)
  const [status, setStatus] = useState('')
  const preview = useRef(null)

  useEffect(() => {
    preview.current.focus()
  }, [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(body)
      setStatus('Draft copied.')
    } catch {
      preview.current.select()
      setStatus('Draft selected. Use your device’s copy command.')
    }
  }

  return (
    <div className="draft-preview">
      <strong>Email draft ready</strong>
      <p>This draft hasn’t been emailed. {href ? 'Review and send in your email app, or copy the draft to email ' : 'Copy this longer draft and email it to '}{emailAddress}.</p>
      <textarea aria-label="Email draft" readOnly ref={preview} rows={5} value={body} />
      <div className="draft-actions">
        {href && <a className="folio-button" href={href}>Open email app <Arrow /></a>}
        <button type="button" onClick={copy}>Copy draft</button>
      </div>
      <span role="status">{status}</span>
    </div>
  )
}
