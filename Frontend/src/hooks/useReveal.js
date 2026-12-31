import { useEffect, useRef, useState } from 'react'

/**
 * Progressive-enhancement scroll reveal.
 * Elements stay visible by default when reduced motion is preferred,
 * when IntersectionObserver is unavailable, or when already in/above the viewport.
 */
export function useReveal(options = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    if (!('IntersectionObserver' in window)) return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const node = ref.current
    if (!node || visible) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const revealAsync = () => window.requestAnimationFrame(() => setVisible(true))

    if (motion.matches || node.getBoundingClientRect().top < window.innerHeight * 0.96) {
      const id = revealAsync()
      return () => window.cancelAnimationFrame(id)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: options.threshold ?? 0.06, rootMargin: options.rootMargin ?? '0px 0px -36px 0px' }
    )

    observer.observe(node)
    const onMotionChange = () => {
      if (motion.matches) {
        setVisible(true)
        observer.disconnect()
      }
    }
    motion.addEventListener('change', onMotionChange)

    return () => {
      observer.disconnect()
      motion.removeEventListener('change', onMotionChange)
    }
  }, [visible, options.threshold, options.rootMargin])

  return [ref, visible]
}
