// Small illustrated examples shown inside each service. "Corner Café" is a made-up business.
import { useState } from 'react'

const BA_ROWS = [
  ['Mobile speed', 'Score 38', 'Score 98'],
  ['First screen', 'Generic welcome text', 'Offer + order button'],
  ['Bookings', 'Phone calls only', 'Online + WhatsApp'],
]

function OldSite() {
  return (
    <div className="ex-old">
      <div className="ex-old-top">info@cornercafe-example.com.au</div>
      <div className="ex-old-nav"><b>Corner Café</b><span>Home</span><span>About Us</span><span>Contact</span></div>
      <div className="ex-old-banner">
        <div className="ex-old-h">Welcome to the Corner Café website</div>
        <p>For many years we have offered coffee and food with quality, ethics and respect for our customers.</p>
      </div>
      <div className="ex-old-box">
        <b>About Us</b>
        <p>Corner Café has been part of the neighbourhood for a long time. Use the menu above to read our history and see photos of the team.</p>
        <small>* Prices available on request. Please call during business hours.</small>
      </div>
      <div className="ex-old-box ex-old-svc">
        <b>Our Services</b>
        <div className="ex-old-cols">
          <i></i>
          <ul><li>Coffee</li><li>Food</li><li>Catering (call for details)</li><li>Gift vouchers</li></ul>
        </div>
      </div>
      <div className="ex-old-foot">© Copyright 2014 Corner Café. All rights reserved. | Site Map</div>
      <div className="ex-web-score ex-score-bad"><strong>38</strong><span>Speed score<br />on mobile</span></div>
    </div>
  )
}

const NEW_CARDS = [
  ['breakfast', 'All-day breakfast', 'From $14'],
  ['coffee', 'Specialty coffee', 'Roasted weekly'],
  ['catering', 'Office catering', 'Order by 4pm'],
]

function NewSite() {
  return (
    <div className="ex-new">
      <div className="ex-new-hero">
        <img src="/images/cafe/hero.webp" alt="" loading="lazy" decoding="async" />
        <div className="ex-new-nav">
          <b>Corner Café</b><span>Menu</span><span>Catering</span><span>Visit</span>
          <span className="ex-new-pill">Order</span>
        </div>
        <div className="ex-new-copy">
          <div className="ex-new-eye">Specialty coffee · Sydney</div>
          <div className="ex-new-h">Coffee worth<br />crossing the bridge for</div>
          <div className="ex-new-btns"><span className="ex-new-btn">Order online</span><span className="ex-new-btn ghost">Book a table</span></div>
        </div>
        <div className="ex-web-score"><strong>98</strong><span>Speed score<br />on mobile</span></div>
      </div>
      <div className="ex-new-cards">
        {NEW_CARDS.map(([img, title, note]) => (
          <div className="ex-new-card" key={img}>
            <img src={`/images/cafe/${img}.webp`} alt="" loading="lazy" decoding="async" />
            <b>{title}</b>
            <small>{note}</small>
          </div>
        ))}
      </div>
    </div>
  )
}

export function WebExample() {
  const [pos, setPos] = useState(50)
  const [snap, setSnap] = useState(false)
  const go = (v) => { setSnap(true); setPos(v) }

  return (
    <div className="ex-ba">
      <div className="ex-ba-legend" aria-hidden="true">
        <span className="ex-lbl-old">&#8592; Before · Old site</span>
        <span className="ex-lbl-new">After · Rebuilt &#8594;</span>
      </div>
      <div className={'ex-web' + (snap ? ' ex-snap' : '')} style={{ '--pos': pos + '%' }}>
        <div className="ex-web-bar" aria-hidden="true"><i></i><i></i><i></i><span>yourcafe.com.au</span></div>
        <div className="ex-ba-stage">
          <div aria-hidden="true"><NewSite /></div>
          <div className="ex-ba-before" aria-hidden="true"><OldSite /></div>
          <span className="ex-ba-line" aria-hidden="true"><span className="ex-ba-knob">&#8596;</span></span>
          <input
            className="ex-ba-range"
            type="range"
            min="0"
            max="100"
            value={pos}
            aria-label="Drag to compare the old website with the rebuilt one"
            onChange={(e) => { setSnap(false); setPos(Number(e.target.value)) }}
          />
        </div>
      </div>

      <div className="ex-ba-rows">
        {BA_ROWS.map(([label, before, after]) => (
          <div className="ex-ba-row" key={label}>
            <span className="ex-ba-k">{label}</span>
            <s>{before}</s>
            <b>{after}</b>
          </div>
        ))}
      </div>

      <div className="ex-ba-ctrl">
        <button type="button" onClick={() => go(100)} aria-pressed={pos === 100}>See before</button>
        <button type="button" onClick={() => go(50)} aria-pressed={pos === 50}>50 / 50</button>
        <button type="button" onClick={() => go(0)} aria-pressed={pos === 0}>See after</button>
      </div>
    </div>
  )
}

export function AutomationExample() {
  return (
    <div className="ex-auto" aria-hidden="true">
      <div className="ex-flow">
        <span>New booking on website</span>
        <i>&#8594;</i>
        <span>Automation</span>
        <i>&#8594;</i>
        <span className="ex-flow-wa">WhatsApp sent in 2s</span>
      </div>
      <div className="ex-wa">
        <div className="ex-wa-top">
          <div className="ex-wa-av">CC</div>
          <div><b>Corner Café</b><small>Business account</small></div>
        </div>
        <div className="ex-wa-chat">
          <div className="ex-msg in">Hi Sarah! Your table for 4 is booked for <b>Saturday at 7:00pm</b>. Reply <b>1</b> to confirm or <b>2</b> to change the time.<small>6:02 pm ✓✓</small></div>
          <div className="ex-msg out">1<small>6:04 pm</small></div>
          <div className="ex-msg in">Confirmed, see you Saturday! We'll send you a reminder 2 hours before.<small>6:04 pm ✓✓</small></div>
          <div className="ex-msg in ex-msg-later">Reminder: your table is at 7:00pm tonight. Parking is free after 6pm on Wentworth St.<small>Sat 5:00 pm ✓✓</small></div>
        </div>
      </div>
    </div>
  )
}

const WEEK = [
  ['Mon', 'Reel', 'Behind the bar: making the house espresso'],
  ['Wed', 'Carousel', '5 things to order on your first visit'],
  ['Fri', 'Stories', 'Weekend specials and a poll'],
  ['Sun', 'TikTok', 'Customer reactions to the new menu'],
]

export function SocialExample() {
  return (
    <div className="ex-social" aria-hidden="true">
      <div className="ex-grid">
        <div className="ex-tile t1"><span className="ex-play">&#9654;</span><small>Reel</small></div>
        <div className="ex-tile t2"><span className="ex-car">1/5</span><small>Carousel</small></div>
        <div className="ex-tile t3"><small>Post</small></div>
        <div className="ex-tile t4"><small>Post</small></div>
        <div className="ex-tile t5"><span className="ex-play">&#9654;</span><small>Reel</small></div>
        <div className="ex-tile t6"><span className="ex-car">1/4</span><small>Carousel</small></div>
      </div>
      <div className="ex-plan">
        {WEEK.map(([day, format, idea]) => (
          <div className="ex-plan-row" key={day}>
            <span className="ex-day">{day}</span>
            <span className="ex-fmt">{format}</span>
            <span className="ex-idea">{idea}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SearchExample() {
  return (
    <div className="ex-search" aria-hidden="true">
      <div className="ex-q"><span className="ex-q-ic"></span>coffee catering manly</div>
      <div className="ex-res ex-ad">
        <div className="ex-res-src"><b>Sponsored</b> · yourcafe.com.au</div>
        <div className="ex-res-t">Office Coffee Catering | Delivered across the Northern Beaches</div>
        <div className="ex-res-d">Fresh pastries and specialty coffee for meetings of 10 to 200. Order online by 4pm for next-day delivery.</div>
        <div className="ex-tag">Paid traffic · Google Ads</div>
      </div>
      <div className="ex-map">
        <div className="ex-map-pin"></div>
        <div>
          <div className="ex-res-t">Corner Café</div>
          <div className="ex-stars">&#9733;&#9733;&#9733;&#9733;&#9733; <span>4.9 · Café · Open until 4pm</span></div>
        </div>
        <div className="ex-tag">Google Maps</div>
      </div>
      <div className="ex-res">
        <div className="ex-res-src">yourcafe.com.au › catering</div>
        <div className="ex-res-t">Coffee & Catering in Manly | Corner Café</div>
        <div className="ex-res-d">Specialty coffee, breakfast and event catering a short walk from the wharf.</div>
        <div className="ex-tag">Organic · SEO</div>
      </div>
    </div>
  )
}
