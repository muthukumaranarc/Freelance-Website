import { useLayoutEffect, useState } from 'react'
import { endpoint, sendMessage } from './api/client'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import SetupSite from './components/SetupSite'
import SuccessPage from './components/SuccessPage'
import './App.css'

function Site({ submitEnquiry }) {
  const { pathname, hash, state } = useLocation()
  // Keep unsent details in memory across plan changes and back navigation only.
  const [brief, setBrief] = useState({})
  const [reference, setReference] = useState(null)

  useLayoutEffect(() => {
    const titles = {
      '/': 'Muthu | Freelance Web Designer & Full-Stack Developer',
      '/setup': 'Project enquiry | Muthu',
      '/success': 'Enquiry status | Muthu',
    }
    document.title = titles[pathname] || 'Page not found | Muthu'
    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.dataset.home ??= description.content
      const descriptions = {
        '/': description.dataset.home,
        '/setup': 'Choose a website plan and share a project brief with Muthu.',
        '/success': 'Check the status of your website enquiry.',
      }
      description.content = descriptions[pathname] || 'Return to Muthu’s freelance portfolio.'
    }
    const section = document.getElementById(hash.slice(1))
    if (section) {
      section.scrollIntoView({ behavior: 'instant' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.querySelector('main h1')?.focus({ preventScroll: true })
    }
  }, [pathname, hash])

  function confirmed(id) {
    setReference(id)
    setBrief({})
  }

  return (
    <>
      {pathname !== '/' && <meta name="robots" content="noindex" />}
      <Routes>
        <Route path="/" element={<LandingPage brief={brief} setBrief={setBrief} />} />
        <Route path="/setup" element={<SetupSite brief={brief} setBrief={setBrief} confirmed={confirmed} submitEnquiry={submitEnquiry} />} />
        <Route path="/success" element={<SuccessPage reference={state?.submitted && reference} />} />
        <Route path="/admin/*" element={<Navigate to="/" replace />} />
        <Route path="*" element={<SuccessPage missing />} />
      </Routes>
    </>
  )
}

export default function App({ router: Router = BrowserRouter, submitEnquiry = endpoint ? sendMessage : null }) {
  return <Router><Site submitEnquiry={submitEnquiry} /></Router>
}
