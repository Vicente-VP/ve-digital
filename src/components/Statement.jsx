const twice = (arr) => [...arr, ...arr]

export default function Statement() {
  return (
    <section className="statement">
      <div style={{ overflow: 'hidden' }} aria-hidden="true">
        <div className="st-row outline st-row1">
          {twice(['FAST WEBSITES', 'SMART AUTOMATIONS', 'REAL RESULTS']).map((t, i) => <span className="st-item" key={i}>{t}</span>)}
        </div>
        <div className="st-row outline st-row2">
          {twice(['SYDNEY BASED', 'REMOTE FRIENDLY', 'SMB FOCUSED']).map((t, i) => <span className="st-item" key={i}>{t}</span>)}
        </div>
        <div className="st-row filled st-row3">
          {Array.from({ length: 12 }, (_, i) => <span className="st-item" key={i}>VE.Digital</span>)}
        </div>
      </div>
      <div className="st-pill">Turning browsers into buyers<small>That is what every project comes down to</small></div>
    </section>
  )
}
