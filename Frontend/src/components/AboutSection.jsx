import './AboutSection.css'
import { Arrow } from './NaveBar'
import { useReveal } from '../hooks/useReveal'
import portrait from '../assets/muthu-about-studio.webp'

const highlights = [
  ['Stack', 'Figma · React · Spring Boot'],
  ['Based in', 'Tamil Nadu, India (IST)'],
  ['Working model', 'Direct, remote worldwide'],
]

export default function AboutSection() {
  const [ref, visible] = useReveal()

  return (
    <section id="about" ref={ref} className={`reveal-section ${visible ? 'is-visible' : 'is-hidden'}`}>
      <div className="about-intro">
        <h2 className="folio-title">I’m <span>Muthu.</span></h2>
        <p>I’m a full-stack developer based in Tamil Nadu, India. I design in Figma, build interfaces with React and use Spring Boot for the work behind the scenes.</p>
        <p>My first question is always what you want a visitor to do. That answer shapes the layout, from the first headline to the enquiry form.</p>
        <dl className="about-facts">
          {highlights.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <a className="folio-button" href="https://muthukumaran-portfolio.web.app" target="_blank" rel="noreferrer">
          View my portfolio <Arrow />
        </a>
      </div>
      <div className="about-portrait">
        <img src={portrait} alt="Muthukumaran, independent web developer" loading="lazy" />
        <span>Full-stack developer</span>
      </div>
    </section>
  )
}
