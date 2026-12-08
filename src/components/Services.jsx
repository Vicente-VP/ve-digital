import { useState } from 'react'
import { WebExample, AutomationExample, SocialExample, SearchExample } from './ServiceExamples.jsx'

const SERVICES = [
  {
    title: 'Web design & development',
    stack: 'WordPress · Shopify · Custom',
    pitch: 'Websites that load fast, look sharp on every phone and turn visitors into enquiries. Built around what your customers need to do: book, buy, call or ask for a quote.',
    included: [
      'Custom design that matches your brand',
      'Mobile first and fast loading',
      'Booking, contact, quote and payment forms',
      'Online stores with Shopify',
      'SEO basics set up from day one',
      'Domain, hosting and SSL handled for you',
    ],
    exampleLabel: 'Drag the handle: the same café, before and after the rebuild',
    Example: WebExample,
  },
  {
    title: 'Business automations',
    stack: 'WhatsApp · Zapier · Make · n8n',
    pitch: 'The repetitive work that eats your day can run on its own. Messages go out on time, leads land in the right place and nobody has to copy and paste between apps.',
    included: [
      'Automatic WhatsApp and SMS messages',
      'Booking confirmations and reminders',
      'Website leads sent straight to your CRM or spreadsheet',
      'Invoices, quotes and payment follow-ups',
      'Review requests after every visit',
      'Connecting the tools you already use',
    ],
    exampleLabel: 'Example: a booking on the website triggers a WhatsApp message',
    Example: AutomationExample,
  },
  {
    title: 'Social media management',
    stack: 'Reels · TikTok · Instagram · LinkedIn',
    pitch: 'Content that makes people stop scrolling and remember your name. We plan it, shoot it, edit it and post it, so your pages stay active without taking your time.',
    included: [
      'Short-form video: Reels, TikTok and Shorts, filmed and edited',
      'Feed posts and carousels',
      'Stories that keep you top of mind',
      'A monthly content calendar',
      'Captions, hashtags and scheduling',
      'A monthly report on what worked',
    ],
    exampleLabel: 'Example: one week of content for a local business',
    Example: SocialExample,
  },
  {
    title: 'SEO & Google Ads',
    stack: 'SEO · Google Ads · Meta Ads',
    pitch: 'Get found by people who are already searching for what you sell. SEO brings steady free traffic over time; paid ads put you at the top of Google and Instagram from day one.',
    included: [
      'Keyword research for your suburb and industry',
      'On-page SEO and site speed',
      'Google Business Profile and Maps',
      'Google Ads search campaigns (paid traffic)',
      'Meta ads on Instagram and Facebook',
      'Conversion tracking and monthly reports',
    ],
    exampleLabel: 'Example: showing up at the top of Google, paid and organic',
    Example: SearchExample,
  },
]

function ServiceItem({ service, index, open, onToggle }) {
  const { title, stack, pitch, included, exampleLabel, Example } = service
  const panelId = `svc-panel-${index}`

  return (
    <div className={'svc-item' + (open ? ' open' : '')}>
      <button type="button" className="svc-head" onClick={onToggle} aria-expanded={open} aria-controls={panelId}>
        <span className="svc-flood"></span>
        <span className="svc-title">{title}</span>
        <span className="svc-stack">{stack}</span>
        <span className="svc-plus" aria-hidden="true"></span>
      </button>
      <div className="svc-panel" id={panelId} role="region" aria-label={title}>
        <div className="svc-panel-in">
          <div className="svc-body">
            <div className="svc-info">
              <p className="svc-pitch">{pitch}</p>
              <div className="svc-inc-h">What's included</div>
              <ul className="svc-inc">
                {included.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <a href="#contact" className="svc-link">Talk about this &#8599;</a>
            </div>
            <figure className="svc-ex">
              <Example />
              <figcaption>{exampleLabel}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  const [openIndex, setOpenIndex] = useState(-1)

  return (
    <section className="svc-section" id="services">
      <div className="svc-header">
        <h2 className="svc-h"><span className="line"><span>What I</span></span><span className="line"><span>build</span></span></h2>
        <p className="svc-desc">Every service is a growth lever. I build things that keep working after the invoice is paid. Tap a service to see what's included.</p>
      </div>
      <div className="svc-list">
        {SERVICES.map((s, i) => (
          <ServiceItem key={s.title} service={s} index={i} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
        ))}
      </div>
    </section>
  )
}
