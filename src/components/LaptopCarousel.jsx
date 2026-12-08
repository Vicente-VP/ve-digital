import { useRef, useState } from 'react'

// Screenshots in a browser window inside a laptop frame. Arrows, dots, swipe and arrow keys.
export default function LaptopCarousel({ slides }) {
  const [index, setIndex] = useState(0)
  const drag = useRef(null)
  const go = (i) => setIndex(Math.max(0, Math.min(slides.length - 1, i)))

  const onPointerDown = (e) => {
    drag.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerUp = (e) => {
    if (drag.current === null) return
    const dx = e.clientX - drag.current
    drag.current = null
    if (Math.abs(dx) > 30) go(index + (dx < 0 ? 1 : -1))
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(index + 1)
    if (e.key === 'ArrowLeft') go(index - 1)
  }

  return (
    <>
      <div className="frame-laptop">
        <div className="fl-lid">
          <div className="fl-camera"></div>
          <div className="fl-top"></div>
          <div className="fl-screen">
            <div className="pcar-wrap" role="region" aria-roledescription="carousel" aria-label="Project screenshots" tabIndex={0} onKeyDown={onKeyDown}>
              <div className="pcar-clip" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (drag.current = null)}>
                <div className="pcar-track" style={{ transform: `translateX(-${index * 100}%)` }}>
                  {slides.map((s, i) => (
                    <div className="pcar-slide" key={s.src} aria-hidden={i !== index}>
                      <div className="pcar-bar"><div className="pcar-dots"><em></em><em></em><em></em></div><span className="pcar-url">{s.url}</span></div>
                      <img src={s.src} alt={s.alt} draggable="false" loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
              <button type="button" className="pcar-btn pcar-prev" onClick={() => go(index - 1)} aria-label="Previous screenshot">&#8592;</button>
              <button type="button" className="pcar-btn pcar-next" onClick={() => go(index + 1)} aria-label="Next screenshot">&#8594;</button>
            </div>
          </div>
        </div>
        <div className="fl-hinge"></div>
        <div className="fl-base"></div>
      </div>
      <div className="pcar-nav">
        {slides.map((s, i) => (
          <button type="button" key={s.src} className={'pcar-dot' + (i === index ? ' on' : '')} onClick={() => go(i)} aria-label={`Screenshot ${i + 1}`} aria-current={i === index} />
        ))}
      </div>
    </>
  )
}
