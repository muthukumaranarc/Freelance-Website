import { Arrow } from './NaveBar'
import computer from '../assets/computer.webp'
import './HeroSection.css'

function StudioLettering() {
  return (
    <svg className="studio-type" viewBox="0 0 961 100" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
      {/* Custom geometric WEB STUDIO lettering */}
      <path d="M0 0h21l13 73L53 0h21l19 73 13-73h21l-20 100H81L64 35l-18 65H20Z"/>
      <path d="M136 0h92v20h-70v20h63v19h-63v21h70v20h-92Z"/>
      <path fillRule="evenodd" d="M240 0h75q21 0 21 21v12q0 12-10 16 12 4 12 17v13q0 21-21 21h-77Zm22 19v21h48q5 0 5-5V24q0-5-5-5Zm0 40v22h50q5 0 5-5V64q0-5-5-5Z"/>
      <path d="M485 0v20h-70q-5 0-5 5v10q0 5 5 5h50q21 0 21 21v18q0 21-21 21h-77V80h71q5 0 5-5V65q0-5-5-5h-50q-21 0-21-21V21q0-21 21-21Z"/>
      <path d="M495 0h99v20h-39v80h-22V20h-38ZM605 0h22v74q0 6 6 6h43q6 0 6-6V0h22v78q0 22-22 22h-55q-22 0-22-22Z"/>
      <path fillRule="evenodd" d="M716 0h66q32 0 32 32v36q0 32-32 32h-66Zm22 20v60h41q13 0 13-13V33q0-13-13-13Z"/>
      <path d="M826 0h22v100h-22Z"/>
      <rect x="871" y="10" width="80" height="80" rx="13" stroke="currentColor" fill="none" strokeWidth="20"/>
    </svg>
  )
}

export default function HeroSection() {
  return (
    <section className="studio" id="hero" tabIndex="-1">
      <div className="studio-ghost" aria-hidden="true">FREELANCE</div>
      <div className="studio-copy">
        <p className="studio-kicker">Independent web developer · Remote worldwide</p>
        <h1>Custom sites.<br />Web apps<span>.</span></h1>
        <p className="studio-intro">I’m Muthu, a full-stack developer in India. Work with me directly on your website or web app, from the first design to launch.</p>
        <div className="studio-actions">
          <a href="#contact">Start a project <Arrow /></a>
          <a href="#projects">View work <Arrow down /></a>
        </div>
      </div>
      <StudioLettering />
      <img className="studio-computer" src={computer} fetchPriority="high" alt="A floating retro computer with orange keys and a glowing code symbol" />
    </section>
  )
}
