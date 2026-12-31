import { Link, useLocation, useNavigate } from 'react-router-dom'
import { servicesData } from '../data/servicesData'
import { categories, readSelection, planURL } from '../data/enquiry'
import EnquiryForm from './EnquiryForm'
import './SetupSite.css'

export default function SetupSite({ brief, setBrief, confirmed, submitEnquiry }) {
  const { search, state } = useLocation()
  const selection = readSelection(search, state)
  const navigate = useNavigate()
  const { category, plan } = selection ?? {}
  const back = category ? '/?category=' + category + '#services' : '/#services'

  return (
    <main className="setup">
      <header className="setup-nav">
        <Link className="studio-mark" to="/"><img src="/muthu.svg" alt="" />MUTHU</Link>
        <Link to={back}>Compare plans</Link>
      </header>
      <h1 tabIndex="-1" className="folio-title">{plan ? 'Tell me about your project.' : 'Choose a website plan.'}</h1>
      <p className="setup-lead">{plan ? 'This is an enquiry. Confirm scope, timing and payment terms with me before committing.' : 'Select a plan to start an enquiry, or discuss a custom project directly.'}</p>
      <div className="setup-grid">
        <aside className="plan-overview">
          <label htmlFor="plan">Website plan</label>
          <select id="plan" value={plan ? planURL(category, plan) : ''}
            onChange={event => navigate(event.target.value, { replace: true })}>
            <option value="" disabled>Select a plan</option>
            {categories.map(group => (
              <optgroup key={group} label={group}>
                {servicesData[group].map(item => <option key={item.title} value={planURL(group, item)}>{group} · {item.title}</option>)}
              </optgroup>
            ))}
          </select>
          {plan && (
            <div aria-live="polite">
              <h2>{plan.price} <small>{plan.subtext}</small></h2>
              <p>{plan.desc}</p>
              <h3>{plan.featuresTitle}</h3>
              <ul>{plan.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
          )}
          <Link to="/#contact">Discuss a custom project</Link>
        </aside>
        {plan && <EnquiryForm key={category + plan.title} selection={selection} brief={brief} setBrief={setBrief} confirmed={confirmed} submitEnquiry={submitEnquiry} />}
      </div>
    </main>
  )
}
