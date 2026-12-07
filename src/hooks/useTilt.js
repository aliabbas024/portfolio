import { useEffect, useRef } from 'react'

// Tilts an element in 3D toward the pointer. Only on devices with a real mouse,
// and never when the visitor has asked the system for reduced motion.
export const useTilt = (maxDegrees = 8) => {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const canTilt =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canTilt) return undefined

    let frame = 0
    const move = (event) => {
      const box = el.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width - 0.5
      const y = (event.clientY - box.top) / box.height - 0.5
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--ry', `${(x * maxDegrees * 2).toFixed(2)}deg`)
        el.style.setProperty('--rx', `${(-y * maxDegrees * 2).toFixed(2)}deg`)
        el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(1)}%`)
        el.style.setProperty('--gy', `${((y + 0.5) * 100).toFixed(1)}%`)
      })
    }
    const reset = () => {
      cancelAnimationFrame(frame)
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }

    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', reset)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', reset)
    }
  }, [maxDegrees])

  return ref
}
