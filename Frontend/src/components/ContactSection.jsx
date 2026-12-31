import { useState } from 'react'
import { Arrow } from './NaveBar'
import { emailAddress as email } from '../data/enquiry'
import { useReveal } from '../hooks/useReveal'
import EnquiryForm from './EnquiryForm'
import './ContactSection.css'

const socials = [
  ['Instagram', 'https://www.instagram.com/m.muthukumaran_55'],
  ['LinkedIn', 'https://www.linkedin.com/in/muthukumaranarc00'],
  ['Email', 'mailto:' + email],
  ['WhatsApp', 'https://wa.me/918610760407'],
]

export default function ContactSection({ brief, setBrief }) {
  const [ref, visible] = useReveal()
  const [copyLabel, setCopyLabel] = useState('Copy email')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyLabel('Copied')
    } catch {
      setCopyLabel('Select the address to copy')
    }
    setTimeout(() => setCopyLabel('Copy email'), 3000)
  }

  return (
    <section id="contact" ref={ref} className={`reveal-section ${visible ? 'is-visible' : 'is-hidden'}`}>
      <div className="contact-intro">
        <h2 className="folio-title">Let’s talk about<br /><span>your project.</span></h2>
        <p>What do you want your website to do? Tell me about your audience, your goals and when you’d like to launch.</p>
        <p className="contact-remote">Based in India (IST, UTC+5:30) — working remotely with clients worldwide. Feel free to mention your preferred currency and budget.</p>
        <div className="contact-address">
          <a href={'mailto:' + email}>{email}</a>
          <button type="button" onClick={copyEmail} aria-live="polite">{copyLabel}</button>
        </div>
        <div className="contact-networks">
          {socials.map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">{name} <Arrow /></a>
          ))}
        </div>
      </div>
      <EnquiryForm brief={brief} setBrief={setBrief} />
    </section>
  )
}
