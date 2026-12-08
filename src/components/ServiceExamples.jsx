// Small illustrated examples shown inside each service. "Corner Café" is a made-up business.

export function WebExample() {
  return (
    <div className="ex-web" aria-hidden="true">
      <div className="ex-web-bar"><i></i><i></i><i></i><span>yourcafe.com.au</span></div>
      <div className="ex-web-page">
        <div className="ex-web-nav"><b>Corner Café</b><span>Menu</span><span>Catering</span><span>Visit</span></div>
        <div className="ex-web-hero">
          <div>
            <div className="ex-web-eye">Specialty coffee · Manly</div>
            <div className="ex-web-h">Coffee worth<br />crossing the bridge for</div>
            <div className="ex-web-btns"><span className="ex-btn-dark">Order online</span><span className="ex-btn-line">Book a table</span></div>
          </div>
          <div className="ex-web-img"></div>
        </div>
        <div className="ex-web-cards">
          <div><em></em>Breakfast</div>
          <div><em></em>Coffee</div>
          <div><em></em>Catering</div>
        </div>
      </div>
      <div className="ex-web-score"><strong>98</strong><span>Speed score<br />on mobile</span></div>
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
