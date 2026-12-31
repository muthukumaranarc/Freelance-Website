import { useRef, useState } from 'react'
import { Arrow } from './NaveBar'
import { useReveal } from '../hooks/useReveal'
import Draft from './Draft'
import './ReviewsSection.css'

const steps = [
  ['Define the scope', 'Tell me who the site is for and what visitors should be able to do. We agree on features, cost and timing.'],
  ['Design and build', 'I sketch the key screens in Figma, then build the responsive interface and any integrations we’ve agreed on.'],
  ['Review and launch', 'We check the pages, forms and mobile experience together before connecting your domain and going live.'],
]

export default function ReviewsSection() {
  const [ref, visible] = useReveal()
  const dialog = useRef(null)
  const [message, setMessage] = useState('')
  const [ready, setReady] = useState(false)

  return (
    <section id="reviews" aria-labelledby="process-heading">
      <div ref={ref} className={`reveal-section ${visible ? 'is-visible' : 'is-hidden'}`}>
      <h2 id="process-heading" className="folio-title">How we’ll work together.</h2>
      <ol className="process-steps">
        {steps.map(([title, detail], index) => (
          <li key={title}>
            <span aria-hidden="true">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
      <div className="process-actions">
        <a className="folio-button" href="#contact">Start a project <Arrow /></a>
        <div className="feedback-line">
          <p>Worked with me before?</p>
          <button type="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>Share feedback</button>
        </div>
      </div>
      </div>
      <dialog ref={dialog} aria-labelledby="feedback-heading">
        <form className="contact-form" onSubmit={event => { event.preventDefault(); setReady(true) }}>
          <div className="feedback-heading">
            <h2 id="feedback-heading">Share feedback</h2>
            <button type="button" onClick={() => dialog.current.close()}>Close</button>
          </div>
          <p className="brief-note">Send a private email to Muthu. Your feedback won’t appear on the site automatically.</p>
          <div className="brief-field">
            <label htmlFor="feedback">Your project and feedback</label>
            <textarea id="feedback" required maxLength={1200} rows={5} value={message} onChange={event => {
              setReady(false)
              setMessage(event.target.value)
            }} />
          </div>
          {ready ? <Draft payload={{ message }} subject="Project feedback" /> :
            <button className="folio-button" disabled={!message.trim()}>Prepare email draft</button>}
        </form>
      </dialog>
    </section>
  )
}
