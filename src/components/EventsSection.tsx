import { ASSOCIATION_EVENTS } from '../data/acmData'

export function EventsSection() {
  return (
    <section id="events" className="section section--alt">
      <div className="container">
        <div className="section-head">
          <div className="term-cmd-line">
            <span className="t-green">acmer@cqupt</span>:<span className="t-dim">~/acm</span>${' '}
            <span>crontab -l # 协会日常与活动</span>
          </div>
          <h2 className="section-title"># 日常训练与品牌活动</h2>
          <p className="section-subtitle">
            &gt; 周末专题授课、校内排位赛、新生赛、重邮校赛与寒暑假集训营，保持稳定训练节奏。
          </p>
        </div>

        <div className="events-grid">
          {ASSOCIATION_EVENTS.map((ev, idx) => (
            <article key={ev.title} className="event-card">
              <div className="event-card__top">
                <span className="event-card__badge">[{ev.badge}]</span>
                <span className="t-muted">JOB_0{idx + 1}</span>
              </div>
              <h3 className="event-card__title">{ev.title}</h3>
              <p className="event-card__desc">{ev.description}</p>
              <div className="event-card__meta">
                <div>
                  <span className="t-dim">TIME: </span>
                  <span>{ev.schedule}</span>
                </div>
                <div>
                  <span className="t-dim">LOC : </span>
                  <span>{ev.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
