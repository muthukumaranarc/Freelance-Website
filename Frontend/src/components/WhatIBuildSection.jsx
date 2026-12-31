import { Link } from 'react-router-dom'
import { Arrow } from './NaveBar'
import { useReveal } from '../hooks/useReveal'
import landing1 from '../assets/build-landing-1.webp'
import landing2 from '../assets/build-landing-2.webp'
import landing3 from '../assets/build-landing-3.webp'
import portfolio1 from '../assets/build-portfolio-1.webp'
import portfolio2 from '../assets/build-portfolio-2.webp'
import portfolio3 from '../assets/build-portfolio-3.webp'
import './WhatIBuildSection.css'

const landingFrames = [landing1, landing2, landing3]
const portfolioFrames = [portfolio1, portfolio2, portfolio3]

function CardFrames({ frames }) {
  return (
    <div className="build-frames" aria-hidden="true">
      {frames.map((src) => (
        <img key={src} src={src} alt="" decoding="async" />
      ))}
    </div>
  )
}

export default function WhatIBuildSection() {
  const [ref, visible] = useReveal()

  return (
    <section id="what-i-build" ref={ref} className={`reveal-section ${visible ? 'is-visible' : 'is-hidden'}`}>
      <div className="build-panel">
        <span className="build-down" aria-hidden="true" />
        <div className="build-heading">
          <div>
            <span className="folio-label">What I build</span>
            <h2 className="folio-title">Websites for businesses<br />and independent creators.</h2>
          </div>
          <p>Pick a starting point below, or tell me about a custom build with accounts, forms or API integrations.</p>
        </div>
        <div className="build-options">
          <Link className="build-sample landing-sample" to="/?category=Business#services">
            <CardFrames frames={landingFrames} />
            <span className="build-symbol" aria-hidden="true">
              <svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20M6 6.5h1m2 0h1"/></svg>
            </span>
            <h3>Landing pages</h3>
            <span className="build-arrow"><Arrow /></span>
          </Link>
          <div className="build-cta">
            <h3>Have a project<br />in mind?</h3>
            <a className="folio-button" href="#services">See plans <Arrow /></a>
            <a className="build-contact" href="#contact">Discuss a project</a>
          </div>
          <Link className="build-sample portfolio-sample" to="/?category=Personal#services">
            <CardFrames frames={portfolioFrames} />
            <span className="build-symbol" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M8 8l-5 4 5 4m8-8 5 4-5 4M14 4l-4 16"/></svg>
            </span>
            <h3>Portfolio websites</h3>
            <span className="build-arrow"><Arrow /></span>
          </Link>
        </div>
      </div>
    </section>
  )
}
