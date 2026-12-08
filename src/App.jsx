import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { startSmoothScroll } from './lib/smoothScroll.js'
import { startSite } from './lib/animations.js'
import Preloader from './components/Preloader.jsx'
import Cursor from './components/Cursor.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Services from './components/Services.jsx'
import Statement from './components/Statement.jsx'
import BuildAnimation from './components/BuildAnimation.jsx'
import Work from './components/Work.jsx'
import About from './components/About.jsx'
import Cta from './components/Cta.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => startSmoothScroll(), [])

  useEffect(() => {
    if (!ready) return
    const ctx = gsap.context(startSite)
    return () => ctx.revert()
  }, [ready])

  return (
    <>
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Statement />
        <BuildAnimation />
        <Work />
        <About />
        <Cta />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
