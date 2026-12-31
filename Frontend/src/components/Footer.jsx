import { Arrow } from './NaveBar'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <a className="studio-mark" href="#hero" aria-label="Muthu home">
        <img src="/muthu.svg" alt="" width="36" height="36" />
        MUTHU
      </a>
      <div className="footer-nav">
        <a href="#hero">Home</a>
        <a href="#projects">Work</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#reviews">Process</a>
        <a href="#contact">Contact</a>
      </div>
      <a className="footer-up" href="#hero" aria-label="Back to top"><Arrow down /></a>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Muthu Freelancing</p>
        <p>Designed and built by Muthukumaran</p>
      </div>
    </footer>
  )
}
