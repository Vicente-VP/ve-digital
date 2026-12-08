const SERVICES = [
  ['Web design & development', 'WordPress · Shopify · Custom'],
  ['Business automations', 'Zapier · Make · n8n · Terraform'],
  ['Social media management', 'Instagram · LinkedIn · TikTok'],
  ['SEO & Google Ads', 'SEO · Paid search · Analytics'],
]

export default function Services() {
  return (
    <section className="svc-section" id="services">
      <div className="svc-header">
        <h2 className="svc-h"><span className="line"><span>What I</span></span><span className="line"><span>build</span></span></h2>
        <p className="svc-desc">Every service is a growth lever. I build things that keep working after the invoice is paid.</p>
      </div>
      <div className="svc-list">
        {SERVICES.map(([title, stack]) => (
          <div className="svc-item" key={title}>
            <div className="svc-flood"></div>
            <span className="svc-title">{title}</span>
            <span className="svc-stack">{stack}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
