// A mock browser that assembles itself as you scroll (animated in lib/animations.js).
export default function BuildAnimation() {
  return (
    <section style={{ background: 'var(--bg)' }} aria-label="How a site comes together">
      <div className="build-wrap" id="buildWrap">
        <div className="build-sticky" id="buildSticky">
          <div className="build-steps">
            <span className="build-step" id="bs1">Structure</span>
            <span className="build-step" id="bs2">Design</span>
            <span className="build-step" id="bs3">Content</span>
            <span className="build-step" id="bs4">Live</span>
          </div>
          <div className="build-title" id="buildTitle">Your site, assembled live</div>
          <div className="bb-wrap" aria-hidden="true">
            <div className="bb">
              <div className="bb-top">
                <div className="bb-dots"><div className="bb-d bb-d1"></div><div className="bb-d bb-d2"></div><div className="bb-d bb-d3"></div></div>
                <div className="bb-url" id="bbUrl">about:blank</div>
              </div>
              <div className="bb-body">
                <div className="bbl bbl-base" id="bbl0"></div>
                <div className="bbl bbl-nav" id="bbl1">
                  <div className="bn-logo">VE.Digital</div>
                  <div className="bn-links"><div className="bn-l"></div><div className="bn-l"></div><div className="bn-l"></div></div>
                  <div className="bn-cta"></div>
                </div>
                <div className="bbl bbl-hero" id="bbl2">
                  <div className="bh-tag">Vicente P. &amp; Elena D. · Sydney</div>
                  <div className="bh-h" id="bhH">GROW YOUR</div>
                  <div className="bh-h2" id="bhH2">BUSINESS</div>
                  <div className="bh-sub" id="bhSub"></div>
                  <div className="bh-sub2" id="bhSub2"></div>
                  <div className="bh-btn" id="bhBtn"><span style={{ padding: '0 .9rem' }}>Start a project</span></div>
                </div>
                <div className="bbl bbl-svcs" id="bbl3">
                  <div className="bsvc"><div className="bsvc-dot"></div><div className="bsvc-t"></div><div className="bsvc-d"></div></div>
                  <div className="bsvc"><div className="bsvc-dot"></div><div className="bsvc-t" style={{ width: 55 }}></div><div className="bsvc-d"></div></div>
                  <div className="bsvc"><div className="bsvc-dot"></div><div className="bsvc-t" style={{ width: 62 }}></div><div className="bsvc-d"></div></div>
                </div>
                <div className="bbl bbl-foot" id="bbl4">
                  <div className="bf-logo">VE.Digital</div>
                  <div className="bf-links"><div className="bf-l"></div><div className="bf-l"></div><div className="bf-l"></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
