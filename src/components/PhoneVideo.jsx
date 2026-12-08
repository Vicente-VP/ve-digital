import { useEffect, useRef, useState } from 'react'

// Muted, looping video in a phone frame. Plays while its project is open.
export default function PhoneVideo({ src, poster, playing }) {
  const video = useRef(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const v = video.current
    if (playing) v.play()?.catch(() => {})
    else v.pause()
  }, [playing])

  const toggleSound = () => {
    const v = video.current
    v.muted = !v.muted
    if (!v.muted && v.paused) v.play()?.catch(() => {})
    setMuted(v.muted)
  }

  return (
    <div className="frame-phone">
      <video ref={video} src={src} poster={poster} muted loop playsInline preload="metadata" />
      <button type="button" className="phone-sound" onClick={toggleSound} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
        {muted ? 'Sound off' : 'Sound on'}
      </button>
    </div>
  )
}
