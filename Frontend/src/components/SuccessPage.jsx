import { Link } from 'react-router-dom'
import { emailAddress } from '../data/enquiry'
import './SuccessPage.css'

export default function SuccessPage({ reference, missing }) {
  return (
    <main className="status-page">
      <Link className="studio-mark" to="/"><img src="/muthu.svg" alt="" />MUTHU</Link>
      <h1 tabIndex="-1" className="folio-title">
        {missing ? 'Page not found.' : reference ? 'Enquiry received.' : 'No confirmation available.'}
      </h1>
      {reference ? (
        <>
          <p>Your enquiry was saved. Keep this reference for any follow-up.</p>
          <strong>{reference}</strong>
          <p>Scope and payment terms still need to be agreed.</p>
        </>
      ) : !missing && <p>Confirmation is only shown immediately after submission. If you’re unsure whether your enquiry arrived, check with me before resending.</p>}
      {!missing && <a href={'mailto:' + emailAddress}>{emailAddress}</a>}
      <Link className="folio-button" to="/">Back to home</Link>
    </main>
  )
}
