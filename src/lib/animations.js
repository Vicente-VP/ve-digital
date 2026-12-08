import { gsap } from 'gsap'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&!?'
const COLS = ['#c84820', '#e06030', '#ff7840', '#141210']

function scrambleChar(span, finalChar, delay) {
  setTimeout(() => {
    let frame = 0
    const total = 24
    const iv = setInterval(() => {
      const p = frame / total
      if (p < 0.72) {
        span.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        span.style.color = COLS[Math.floor(Math.random() * COLS.length)]
      } else {
        span.textContent = finalChar
        span.style.color = p > 0.9 ? 'var(--ink)' : COLS[1]
      }
      frame++
      if (frame > total) {
        span.textContent = finalChar
        span.style.color = 'var(--ink)'
        clearInterval(iv)
      }
    }, 60)
  }, delay)
}

// Lock each hero letter's width once the font has loaded, so the scramble does not shift the layout.
export function lockHeroLetters() {
  const lock = () =>
    document.querySelectorAll('.hero-h1 .sc').forEach((s) => {
      const w = s.getBoundingClientRect().width
      if (w > 0) {
        s.style.width = w + 'px'
        s.style.display = 'inline-block'
        s.style.textAlign = 'center'
      }
    })
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(lock)
  else setTimeout(lock, 250)
}

function revealLines(sel) {
  document.querySelectorAll(sel).forEach((el) => {
    gsap.to(el, { y: '0%', duration: 0.9, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 90%' } })
  })
}

function initBuild() {
  const steps = ['bs1', 'bs2', 'bs3', 'bs4'].map((id) => document.getElementById(id))
  const url = document.getElementById('bbUrl')
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#buildWrap',
      pin: '#buildSticky',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.5,
      onUpdate(self) {
        const p = self.progress
        ;[0.01, 0.28, 0.54, 0.8].forEach((at, i) => steps[i].classList.toggle('on', p >= at))
        url.textContent =
          p < 0.14 ? 'about:blank' : p < 0.32 ? 'yoursite.com.au loading...' : p < 0.56 ? 'yoursite.com.au' : 'yoursite.com.au ✓'
      },
    },
  })
  tl.fromTo('#buildTitle', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.08 }, 0)
  tl.fromTo('#bbl0', { xPercent: -110 }, { xPercent: 0, duration: 0.2, ease: 'power2.out' }, 0.02)
  tl.fromTo('#bbl1', { xPercent: 110 }, { xPercent: 0, duration: 0.18, ease: 'power2.out' }, 0.24)
  tl.fromTo('#bbl2', { xPercent: -110 }, { xPercent: 0, duration: 0.2, ease: 'power2.out' }, 0.44)
  tl.fromTo('#bhH', { width: 0 }, { width: 'auto', duration: 0.12, ease: 'none' }, 0.52)
  tl.fromTo('#bhH2', { width: 0 }, { width: 'auto', duration: 0.1, ease: 'none' }, 0.58)
  tl.fromTo('#bhSub', { width: 0 }, { width: '62%', duration: 0.06, ease: 'none' }, 0.62)
  tl.fromTo('#bhSub2', { width: 0 }, { width: '48%', duration: 0.05, ease: 'none' }, 0.64)
  tl.fromTo('#bhBtn', { width: 0 }, { width: '148px', duration: 0.05, ease: 'none' }, 0.66)
  tl.fromTo('#bbl3', { xPercent: 110 }, { xPercent: 0, duration: 0.16, ease: 'power2.out' }, 0.68)
  tl.fromTo('#bbl4', { xPercent: -110 }, { xPercent: 0, duration: 0.14, ease: 'power2.out' }, 0.84)
}

// Entrance and scroll animations, run once the preloader has gone.
export function startSite() {
  gsap.from('nav', { y: -16, opacity: 0, duration: 0.6, ease: 'power2.out' })
  gsap.from('.hero-eye', { y: 10, opacity: 0, duration: 0.6, ease: 'power2.out', delay: 0.1 })

  document.querySelectorAll('.hero-h1 .h1-inner').forEach((inner, i) => {
    gsap.to(inner, {
      y: '0%',
      duration: 0.85,
      ease: 'power4.out',
      delay: 0.15 + i * 0.1,
      onComplete: () => inner.querySelectorAll('.sc').forEach((sp, j) => scrambleChar(sp, sp.textContent, j * 85)),
    })
  })

  gsap.to('.hero-hr', { scaleX: 1, duration: 0.8, ease: 'power3.out', delay: 0.5 })
  gsap.to('.hero-foot', { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 0.6 })
  gsap.to('.hero-scroll', { opacity: 1, duration: 0.5, delay: 0.9 })

  revealLines('.svc-h .line span')
  gsap.from('.svc-desc', { y: 14, opacity: 0, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: '.svc-desc', start: 'top 90%' } })
  document.querySelectorAll('.svc-item').forEach((el, i) => {
    gsap.from(el, { x: -30, opacity: 0, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' }, delay: i * 0.05 })
  })
  revealLines('.work-h .line span')
  document.querySelectorAll('.proj-row').forEach((el, i) => {
    gsap.from(el, { y: 18, opacity: 0, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, delay: i * 0.07 })
  })
  revealLines('.about-h .line span')
  gsap.from('.about-stats', { y: 20, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.about-stats', start: 'top 85%' } })
  document.querySelectorAll('.about-p').forEach((el, i) => {
    gsap.from(el, { y: 14, opacity: 0, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' }, delay: i * 0.07 })
  })
  revealLines('.cta-h .line span')
  revealLines('.contact-h .line span')
  gsap.from('.cta-sub', { y: 12, opacity: 0, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: '.cta-sub', start: 'top 90%' } })

  gsap.to('.st-row1', { x: '-8%', scrollTrigger: { trigger: '.statement', start: 'top bottom', end: 'bottom top', scrub: 1.5 } })
  gsap.to('.st-row2', { x: '8%', scrollTrigger: { trigger: '.statement', start: 'top bottom', end: 'bottom top', scrub: 1.5 } })

  initBuild()
}
