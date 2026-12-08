import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function Preloader({ onDone }) {
  const root = useRef(null)

  useEffect(() => {
    const pre = root.current
    const ctx = gsap.context(() => {
      const num = pre.querySelector('.pre-pct')
      const c = { n: 0 }
      gsap.to('.pre-word span', { y: '0%', duration: 0.7, ease: 'power3.out' })
      gsap.to('.pre-bar', { width: '100%', duration: 1.6, ease: 'power2.inOut' })
      gsap.to(c, {
        n: 100,
        duration: 1.6,
        ease: 'power2.inOut',
        onUpdate: () => (num.textContent = Math.round(c.n) + '%'),
        onComplete: () => gsap.to(pre, { yPercent: -100, duration: 0.85, ease: 'power3.inOut', delay: 0.2, onComplete: onDone }),
      })
    }, pre)
    return () => ctx.revert()
  }, [onDone])

  return (
    <div id="pre" ref={root} aria-hidden="true">
      <div className="pre-word"><span>VE.Digital</span></div>
      <div className="pre-pct">0%</div>
      <div className="pre-bar"></div>
    </div>
  )
}
