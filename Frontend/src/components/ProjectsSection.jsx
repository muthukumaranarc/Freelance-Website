import { useCallback, useEffect, useRef, useState } from 'react'
import { allProjects } from '../data/projectsData'
import { Arrow } from './NaveBar'
import { useReveal } from '../hooks/useReveal'
import './ProjectsSection.css'

function getMetrics(row) {
  if (!row || row.children.length < 2) return { step: 0, count: allProjects.length, maxIndex: Math.max(0, allProjects.length - 1) }
  const step = row.children[1].offsetLeft - row.children[0].offsetLeft
  if (!step) return { step: 0, count: allProjects.length, maxIndex: Math.max(0, allProjects.length - 1) }
  const maxIndex = Math.max(0, Math.round((row.scrollWidth - row.clientWidth) / step))
  return { step, count: maxIndex + 1, maxIndex }
}

export default function ProjectsSection() {
  const [sectionRef, visible] = useReveal()
  const gallery = useRef(null)
  const dragStart = useRef(null)
  const targetIndex = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [slideCount, setSlideCount] = useState(allProjects.length)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  const syncMetrics = useCallback(() => {
    const row = gallery.current
    if (!row) return
    const { step, count } = getMetrics(row)
    setSlideCount(count)
    if (!step) return
    const current = Math.min(count - 1, Math.max(0, Math.round(row.scrollLeft / step)))
    if (targetIndex.current !== null && current === targetIndex.current) {
      targetIndex.current = null
    }
    setActiveIndex(current)
  }, [])

  const goTo = useCallback((index, wrap = false) => {
    const row = gallery.current
    if (!row) return
    const { step, count } = getMetrics(row)
    if (!step || count <= 1) return
    const next = wrap
      ? ((index % count) + count) % count
      : Math.min(count - 1, Math.max(0, index))
    targetIndex.current = next
    setActiveIndex(next)
    row.scrollTo({ left: next * step })
  }, [])

  useEffect(() => {
    const row = gallery.current
    if (!row) return
    let frame = null
    const onScroll = () => {
      if (frame === null) frame = window.requestAnimationFrame(() => { frame = null; syncMetrics() })
    }
    syncMetrics()
    row.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', syncMetrics)
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(syncMetrics) : null
    resizeObserver?.observe(row)
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame)
      row.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', syncMetrics)
      resizeObserver?.disconnect()
    }
  }, [syncMetrics])

  useEffect(() => {
    if (!playing || allProjects.length < 2) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const stopForMotion = () => { if (motion.matches) setPlaying(false) }
    motion.addEventListener('change', stopForMotion)
    const row = gallery.current
    const timer = window.setInterval(() => {
      const bounds = row.getBoundingClientRect()
      if (document.hidden || bounds.bottom < 0 || bounds.top > window.innerHeight) return
      if (!row.matches(':hover, :focus-within')) {
        const { step } = getMetrics(row)
        const base = targetIndex.current ?? (step ? Math.round(row.scrollLeft / step) : 0)
        goTo(base + 1, true)
      }
    }, 6000)
    return () => {
      motion.removeEventListener('change', stopForMotion)
      window.clearInterval(timer)
    }
  }, [playing, goTo])

  function browse(direction) {
    setPlaying(false)
    const row = gallery.current
    const { step } = getMetrics(row)
    const base = targetIndex.current ?? (step ? Math.round(row.scrollLeft / step) : activeIndex)
    goTo(base + direction, true)
  }

  function jumpTo(index) {
    setPlaying(false)
    goTo(index, false)
  }

  function onGalleryKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      browse(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      browse(-1)
    } else if (event.key === 'Home') {
      event.preventDefault()
      jumpTo(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      jumpTo(slideCount - 1)
    }
  }

  function startDrag(event) {
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('a')) return
    setPlaying(false)
    event.currentTarget.setPointerCapture(event.pointerId)
    dragStart.current = event.clientX
  }

  function finishDrag(event) {
    if (dragStart.current === null) return
    const distance = dragStart.current - event.clientX
    dragStart.current = null
    if (Math.abs(distance) > 30) browse(Math.sign(distance))
  }

  const displayIndex = Math.min(activeIndex, Math.max(0, slideCount - 1))

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`reveal-section ${visible ? 'is-visible' : 'is-hidden'}`}
      role="region"
      aria-label="Selected work"
      aria-roledescription="carousel"
    >
      <div className="work-heading">
        <div>
          <h2 className="folio-title">Selected work</h2>
        </div>
        {allProjects.length > 1 && <div className="work-controls">
          <span className="work-count" aria-live={playing ? 'off' : 'polite'}>
            {String(displayIndex + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')}
          </span>
          <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} aria-pressed={!playing}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M6 3v18l14-9z'}/>
            </svg>
          </button>
          <button type="button" onClick={() => browse(-1)} aria-label="Previous project"><Arrow down /></button>
          <button type="button" onClick={() => browse(1)} aria-label="Next project"><Arrow down /></button>
        </div>}
      </div>
      {!allProjects.length && <p>No previews available. <a href="#contact">Ask about a project</a></p>}
      <div
        ref={gallery}
        className="work-gallery"
        tabIndex={0}
        aria-label="Project slides — use left and right arrow keys to browse"
        onKeyDown={onGalleryKeyDown}
        onFocus={() => setPlaying(false)}
        onPointerDown={startDrag}
        onPointerUp={finishDrag}
        onPointerCancel={() => { dragStart.current = null }}
        onTouchStart={() => setPlaying(false)}
      >
        {allProjects.map((project, index) => (
          <article key={project.id} aria-roledescription="slide" aria-label={`${index + 1} of ${allProjects.length}: ${project.title}`}>
            <div className="work-media">
              <img src={project.image} alt={project.title + ' website preview'}
                onError={event => { event.currentTarget.hidden = true }} loading="lazy" draggable="false" />
            </div>
            <div className="work-summary">
              <span className="work-kind">{project.type}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div>
                {project.siteUrl && <a className="folio-button" href={project.siteUrl} aria-label={'View site for ' + project.title} target="_blank" rel="noreferrer">View site <Arrow /></a>}
                <a className="work-code-link" aria-label={'View code for ' + project.title} href={project.codeUrl} target="_blank" rel="noreferrer">View code</a>
              </div>
            </div>
          </article>
        ))}
      </div>
      {slideCount > 1 && (
        <div className="work-dots" role="group" aria-label="Choose a slide position">
          {Array.from({ length: slideCount }, (_, index) => (
            <button
              key={index}
              type="button"
              className={index === displayIndex ? 'work-dot active' : 'work-dot'}
              aria-label={`Go to slide ${index + 1} of ${slideCount}`}
              aria-current={index === displayIndex ? 'true' : undefined}
              onClick={() => jumpTo(index)}
            />
          ))}
        </div>
      )}
    </section>
  )
}
