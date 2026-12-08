import { useEffect, useRef, useState } from 'react'
import { scrollToY } from '../lib/smoothScroll.js'
import PhoneVideo from './PhoneVideo.jsx'
import LaptopCarousel from './LaptopCarousel.jsx'

const BUSCAVEST_SLIDES = [
  { url: 'buscavest.com.br', src: '/images/bv-landing.png', alt: 'BuscaVest homepage' },
  { url: 'buscavest.com.br/resultados', src: '/images/bv-results.png', alt: 'BuscaVest results' },
  { url: 'buscavest.com.br/mapa', src: '/images/bv-mapa.png', alt: 'BuscaVest mapa' },
]

const PROJECTS = [
  {
    name: 'EEF Coffee',
    year: '2026',
    role: 'Content creation',
    type: ['Content', 'Social'],
    text: [
      'EEF is a specialty café and urban camping supply store in Darlinghurst, Sydney. Behind the bar: a house espresso and a rotating pour-over menu, with beans from roasters like Market Lane. Inside: arched windows, velvet booths and a slow, European feel.',
      'We visited and produced a short-form video for their socials, free of charge, to capture the space and the coffee ritual the way a customer experiences it.',
    ],
    tag: 'Short-form video · Pro bono',
    media: (open) => <PhoneVideo src="/videos/eef.mp4" poster="/videos/eef-poster.jpg" playing={open} />,
  },
  {
    name: 'BuscaVest',
    year: '2024-2026',
    role: 'Co-founder',
    type: ['EdTech', 'Platform'],
    text: [
      'EdTech platform helping Brazilian high school students discover career paths and prepare for university entrance exams. Built from zero, with a personalised diagnostic, visual career map and curated study tracks.',
    ],
    tag: 'Platform live from zero',
    media: () => <LaptopCarousel slides={BUSCAVEST_SLIDES} />,
  },
  {
    name: 'Neural network training pipeline',
    year: '2023',
    role: 'Infrastructure & ML',
    type: ['ML', 'Automation'],
    text: [
      'Automated infrastructure for training neural networks at scale. Terraform provisions the whole Kubernetes cluster as code, and each training run is deployed as a containerised job, so experiments start with one command, run in identical environments every time, and the cluster scales up for training and back down when it\u2019s done.',
      'No manual server setup, no "works on my machine": the full stack can be rebuilt or torn down from the repository in minutes.',
    ],
    tag: 'Kubernetes · Terraform · IaC',
  },
]

function ProjectRow({ project, open, onToggle }) {
  const row = useRef(null)
  const expand = useRef(null)

  // Open to the content's real height, and keep it right when the window is resized or rotated.
  useEffect(() => {
    const ex = expand.current
    if (!open) {
      ex.style.maxHeight = ''
      return
    }
    const fit = () => {
      ex.style.maxHeight = 'none'
      ex.style.maxHeight = ex.scrollHeight + 'px'
    }
    ex.style.maxHeight = ex.scrollHeight + 'px'
    const t = setTimeout(() => {
      const navH = document.querySelector('nav')?.offsetHeight || 72
      scrollToY(row.current.getBoundingClientRect().top + window.scrollY - navH - 16)
    }, 80)
    window.addEventListener('resize', fit)
    return () => {
      clearTimeout(t)
      window.removeEventListener('resize', fit)
    }
  }, [open])

  const onKey = (e) => {
    if (e.target !== e.currentTarget) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onToggle()
    }
  }

  return (
    <div
      ref={row}
      className={'proj-row' + (open ? ' open' : '')}
      onClick={onToggle}
      onKeyDown={onKey}
      role="button"
      tabIndex={0}
      aria-expanded={open}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <h3 className="proj-name">{project.name}</h3>
        <div className="proj-year">{project.year} &nbsp; {project.role}</div>
        <div className="proj-expand" ref={expand}>
          {project.text.map((p, i) => (
            <p key={i} style={{ paddingTop: i ? '.6rem' : '.8rem' }}>{p}</p>
          ))}
          <div className="proj-tag">{project.tag}</div>
          {project.media && (
            <div className="proj-car" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
              {project.media(open)}
            </div>
          )}
        </div>
      </div>
      <div className="proj-right">
        <div className="proj-type">{project.type[0]}<br />{project.type[1]}</div>
        <div className="proj-arrow" aria-hidden="true">&#8599;</div>
      </div>
    </div>
  )
}

export default function Work() {
  const [openIndex, setOpenIndex] = useState(-1)

  return (
    <section className="work" id="work">
      <div className="work-header">
        <div className="work-eye">Selected work</div>
        <h2 className="work-h"><span className="line"><span>Projects</span></span><span className="line"><span>that ship</span></span></h2>
      </div>
      <div className="proj-list">
        {PROJECTS.map((p, i) => (
          <ProjectRow key={p.name} project={p} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
        ))}
      </div>
    </section>
  )
}
