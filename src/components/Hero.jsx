import { useEffect } from 'react'
import { lockHeroLetters } from '../lib/animations.js'

const WORDS = ['GROW', 'YOUR', 'BUSINESS']

export default function Hero() {
  useEffect(lockHeroLetters, [])

  return (
    <section className="hero" id="top">
      <p className="hero-eye">Vicente P. &amp; Elena D. &nbsp; Sydney, NSW &nbsp; Available for projects</p>
      <h1 className="hero-h1" aria-label="Grow your business">
        {WORDS.map((word) => (
          <div className="h1-line" key={word} aria-hidden="true">
            <span className="h1-inner">
              {word.split('').map((c, i) => (
                <span className="sc" key={i}>{c}</span>
              ))}
            </span>
          </div>
        ))}
      </h1>
      <div className="hero-hr"></div>
      <div className="hero-foot">
        <p className="hero-desc">Digital partner for Australian small businesses. Fast websites, smart automations and marketing that actually works. No agency overhead.</p>
        <div><a href="#contact" className="btn-mag" data-label="Let's talk"><span>Start a project</span></a></div>
      </div>
      <div className="hero-scroll" aria-hidden="true"><div className="hero-scroll-arrow"></div><span>Scroll</span></div>
    </section>
  )
}
