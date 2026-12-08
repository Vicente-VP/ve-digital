import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const HOVERABLE = 'a,button,.svc-item,.proj-row'

// Custom cursor plus the magnetic pull on .btn-mag buttons (mouse devices only; CSS hides it on touch).
export default function Cursor() {
  const cur = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, raf
    let hovered = null

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      const mag = e.target.closest?.('.btn-mag')
      if (mag) {
        const r = mag.getBoundingClientRect()
        gsap.to(mag, { x: (mx - (r.left + r.width / 2)) * 0.18, y: (my - (r.top + r.height / 2)) * 0.22, duration: 0.4, ease: 'power2.out' })
      }
    }
    const onOver = (e) => {
      const el = e.target.closest?.(HOVERABLE)
      if (el === hovered) return
      leave()
      if (!el) return
      hovered = el
      cur.current.classList.add('big')
      ring.current.style.opacity = '0'
      const text = el.getAttribute('data-label')
      if (text) {
        label.current.textContent = text
        label.current.classList.add('on')
      }
    }
    const leave = () => {
      if (!hovered) return
      if (hovered.classList.contains('btn-mag')) gsap.to(hovered, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,.5)' })
      hovered = null
      cur.current.classList.remove('big')
      ring.current.style.opacity = '1'
      label.current.classList.remove('on')
    }
    const loop = () => {
      cur.current.style.left = mx + 'px'
      cur.current.style.top = my + 'px'
      rx += (mx - rx) * 0.1
      ry += (my - ry) * 0.1
      ring.current.style.left = rx + 'px'
      ring.current.style.top = ry + 'px'
      label.current.style.left = mx + 'px'
      label.current.style.top = my + 36 + 'px'
      raf = requestAnimationFrame(loop)
    }
    loop()
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [])

  return (
    <>
      <div id="cur" ref={cur} aria-hidden="true"></div>
      <div id="cur-label" ref={label} aria-hidden="true"></div>
      <div id="ring" ref={ring} aria-hidden="true"></div>
    </>
  )
}
