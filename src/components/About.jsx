export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-wrap">
        <div>
          <h2 className="about-h"><span className="line"><span>I build</span></span><span className="line"><span>things</span></span><span className="line"><span>that work</span></span></h2>
          <div className="about-stats">
            <div><div className="stat-n">4+</div><div className="stat-l">Years</div></div>
            <div><div className="stat-n">AU</div><div className="stat-l">Sydney</div></div>
            <div><div className="stat-n">SMB</div><div className="stat-l">Focus</div></div>
          </div>
        </div>
        <div>
          <div className="about-eye">About</div>
          <p className="about-p">I am based in Sydney and have spent the last four years building digital products. I started out co-founding an edtech startup called <strong>BuscaVest</strong>, a platform that helps Brazilian high school students discover career paths and prepare for university. That taught me how to build a product from zero.</p>
          <p className="about-p">I have also done infrastructure work, automating a science research lab using <strong>Terraform</strong>, turning a slow manual setup into something any team member could run in minutes.</p>
          <p className="about-p">These days I work directly with small businesses across Australia. No project managers, no handoffs. Clearer communication and faster delivery.</p>
          <a href="#contact" className="about-cta">Work with me &#8599;</a>
        </div>
      </div>
    </section>
  )
}
