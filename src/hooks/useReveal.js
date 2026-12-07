import { useEffect, useRef, useState } from 'react'

// Returns [ref, className]: the class becomes "reveal is-visible" once the element
// scrolls into view, so sections rise in from slightly behind the page.
// The class is React state (not classList) so re-renders never remove it.
export const useReveal = () => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window))

  useEffect(() => {
    const el = ref.current
    if (!el || visible) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      // threshold 0 so tall blocks (the one-column product list on phones) still appear
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [visible])

  return [ref, visible ? 'reveal is-visible' : 'reveal']
}
