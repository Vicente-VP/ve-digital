import { useRef, useState } from 'react'
import { EMAILS, PHONE, LINKEDIN } from './contactInfo.js'

// Web3Forms access keys are public by design: they only let someone send a message to the
// inbox the key was created for, so it is safe in the browser.
const WEB3FORMS_KEY = 'c35365a8-1ad1-4cac-86b5-84fda02b9065'
const ENDPOINT = 'https://api.web3forms.com/submit'
const COOLDOWN_MS = 60_000
const MIN_FILL_MS = 3_000
const LIMITS = { first_name: 60, last_name: 60, email: 120, message: 3000 }
const SERVICES = ['A website', 'Automations', 'Social media management', 'SEO / Google Ads', 'A few things', 'Not sure yet']
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i
// Strip control characters and anything that looks like markup before sending.
const clean = (s) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/[<>]/g, '').trim()

function validate(v) {
  const errors = {}
  if (!v.first_name) errors.first_name = 'Please add your first name.'
  if (!v.last_name) errors.last_name = 'Please add your last name.'
  if (!EMAIL_RE.test(v.email)) errors.email = 'Please add a valid email.'
  if (!SERVICES.includes(v.service)) errors.service = 'Please pick a service.'
  if (v.message.length < 10) errors.message = 'Tell me a little more (at least 10 characters).'
  return errors
}

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')
  const openedAt = useRef(Date.now())

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    const data = new FormData(form)

    // Honeypot: real people never see or tick this box, bots that fill every field do.
    if (data.get('botcheck')) return setStatus('sent')
    // Bots submit instantly; people take at least a few seconds.
    if (Date.now() - openedAt.current < MIN_FILL_MS) return setNotice('Please take a moment to fill in the form.')

    const last = Number(localStorage.getItem('ve-form-sent') || 0)
    if (Date.now() - last < COOLDOWN_MS) return setNotice('Message already sent. Please wait a minute before sending another.')

    const values = {}
    for (const k of ['first_name', 'last_name', 'email', 'service', 'message']) {
      values[k] = clean(String(data.get(k) || '')).slice(0, LIMITS[k] || 200)
    }
    const found = validate(values)
    setErrors(found)
    setNotice('')
    if (Object.keys(found).length) {
      form.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus()
      return
    }

    const payload = new FormData()
    payload.append('access_key', WEB3FORMS_KEY)
    payload.append('subject', `New project enquiry from ${values.first_name} ${values.last_name}`)
    payload.append('from_name', 'VE.Digital website')
    payload.append('botcheck', '')
    payload.append('name', `${values.first_name} ${values.last_name}`)
    payload.append('email', values.email)
    payload.append('service', values.service)
    payload.append('message', values.message)

    setStatus('sending')
    const abort = new AbortController()
    const timer = setTimeout(() => abort.abort(), 15_000)
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', body: payload, headers: { Accept: 'application/json' }, signal: abort.signal })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || !json.success) throw new Error(json.message || 'Send failed')
      localStorage.setItem('ve-form-sent', String(Date.now()))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    } finally {
      clearTimeout(timer)
    }
  }

  const field = (name) => ({
    name,
    id: 'f-' + name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? 'e-' + name : undefined,
    maxLength: LIMITS[name],
  })
  const err = (name) => errors[name] && <p className="ff-err" id={'e-' + name}>{errors[name]}</p>

  return (
    <section className="contact" id="contact">
      <div className="contact-wrap">
        <div>
          <h2 className="contact-h"><span className="line"><span>Let's talk</span></span><span className="line"><span>about your</span></span><span className="line"><span>project</span></span></h2>
          <p className="contact-desc">Fill in the form or reach out directly. Every project starts with a conversation.</p>
          <div className="ci-row"><div className="ci-label">Email</div><div className="ci-val">{EMAILS.map((m, i) => <span key={m}>{i > 0 && <br />}<a href={'mailto:' + m}>{m}</a></span>)}</div></div>
          <div className="ci-row" style={{ marginTop: '.4rem' }}><div className="ci-label">Phone</div><div className="ci-val"><a href={PHONE.href}>{PHONE.text}</a></div></div>
          <div className="ci-row" style={{ marginTop: '.4rem' }}><div className="ci-label">LinkedIn</div><div className="ci-val"><a href={LINKEDIN.url} target="_blank" rel="noopener noreferrer">{LINKEDIN.handle}</a></div></div>
          <div className="ci-row" style={{ marginTop: '.4rem' }}><div className="ci-label">Location</div><div className="ci-val">Sydney, NSW · Remote friendly</div></div>
        </div>
        <div>
          {status === 'sent' ? (
            <div className="form-ok" role="status" style={{ display: 'block' }}>Message received. I will be in touch within 24 hours.</div>
          ) : (
            <form id="cForm" onSubmit={onSubmit} noValidate>
              <div className="ff-row">
                <div className="ff"><label htmlFor="f-first_name">First name</label><input type="text" placeholder="Jane" autoComplete="given-name" required {...field('first_name')} />{err('first_name')}</div>
                <div className="ff"><label htmlFor="f-last_name">Last name</label><input type="text" placeholder="Smith" autoComplete="family-name" required {...field('last_name')} />{err('last_name')}</div>
              </div>
              <div className="ff"><label htmlFor="f-email">Email</label><input type="email" placeholder="jane@business.com.au" autoComplete="email" inputMode="email" required {...field('email')} />{err('email')}</div>
              <div className="ff">
                <label htmlFor="f-service">What do you need?</label>
                <select defaultValue="" required {...field('service')}>
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => <option key={s}>{s}</option>)}
                </select>
                {err('service')}
              </div>
              <div className="ff"><label htmlFor="f-message">Tell me about your business</label><textarea placeholder="What you do, what problem you want to fix..." required {...field('message')} />{err('message')}</div>
              <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div style={{ marginTop: '1.5rem' }}>
                <button type="submit" className="btn-mag" disabled={status === 'sending'} style={{ border: 'none', cursor: 'none', width: '100%' }}>
                  <span>{status === 'sending' ? 'Sending…' : 'Send message'}</span>
                </button>
              </div>
              <p className="ff-note" role="status" aria-live="polite">
                {status === 'error' ? <>Something went wrong. Please try again or email <a href={'mailto:' + EMAILS[0]}>{EMAILS[0]}</a>.</> : notice}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
