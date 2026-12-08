const TOOLS = ['WordPress', 'Shopify', 'Zapier', 'Make', 'n8n', 'Terraform', 'Google Ads', 'SEO', 'Instagram', 'TikTok', 'Analytics', 'APIs']

export default function Marquee() {
  return (
    <div className="marq" aria-hidden="true">
      <div className="marq-track">
        {[...TOOLS, ...TOOLS].map((t, i) => (
          <span className="mq-i" key={i}><span className="mq-dot">&#11044;</span>{t}</span>
        ))}
      </div>
    </div>
  )
}
