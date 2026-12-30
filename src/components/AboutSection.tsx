import { ASSOCIATION_PILLARS } from '../data/acmData'

export function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head">
          <div className="term-cmd-line">
            <span className="t-green">acmer@cqupt</span>:<span className="t-dim">~/acm</span>${' '}
            <span>ls -la ./pillars/</span>
          </div>
          <h2 className="section-title"># 关于重庆邮电大学 ACM 协会</h2>
          <p className="section-subtitle">
            &gt; 面向全校的算法竞赛与程序设计极客社区，用严谨的训练与真实的赛场淬炼硬核能力。
          </p>
        </div>

        <div className="pillars-grid">
          {ASSOCIATION_PILLARS.map((pillar) => (
            <article key={pillar.id} className="pillar-card">
              <div className="pillar-card__top">
                <span className="pillar-card__code">[{pillar.code}]</span>
                <span className="pillar-card__perm">drwxr-xr-x</span>
              </div>
              <h3 className="pillar-card__title">{pillar.title}</h3>
              <p className="pillar-card__subtitle">&gt; {pillar.subtitle}</p>
              <p className="pillar-card__desc">{pillar.description}</p>
              <ul className="pillar-card__list">
                {pillar.highlights.map((item) => (
                  <li key={item}>
                    <span className="t-green">+</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
