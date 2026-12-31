import { useEffect, useState } from 'react'
import './NaveBar.css'

const links = [
  ['hero', 'Home'], ['projects', 'Work'], ['about', 'About'],
  ['services', 'Services'], ['reviews', 'Process'],
]

export function Arrow({ down = false }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d={down ? 'M12 3v17m-8-8 8 8 8-8' : 'M5 19 19 5M5 5h14v14'} />
    </svg>
  )
}

export default function NaveBar() {
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section[id]'))
    let frame = null
    const update = () => {
      frame = null
      const doc = document.documentElement
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight)
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollable))
      setProgress(ratio)
      setScrolled(window.scrollY > 48)
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 24) {
        setActive('contact')
        return
      }
      const current = sections.findLast(section => section.getBoundingClientRect().top <= 136)
      setActive(current?.id === 'what-i-build' ? 'hero' : current?.id ?? 'hero')
    }
    const schedule = () => {
      if (frame === null) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return (
    <nav className={scrolled ? 'studio-nav scrolled' : 'studio-nav'} aria-label="Main">
      <a className="studio-mark" href="#hero" aria-label="Muthu home">
        <img src="/muthu.svg" alt="" width="36" height="36" />
        MUTHU
      </a>
      <div className="studio-links">
        {links.map(([id, label]) => (
          <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{label}</a>
        ))}
      </div>
      <a href="#contact" className="studio-talk folio-button" aria-current={active === 'contact' ? 'location' : undefined}>Let's talk <Arrow /></a>
      <span className="nav-progress" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
    </nav>
  )
}
