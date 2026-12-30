import { useState } from 'react'
import { HONORS_LIST, type HonorItem } from '../data/acmData'

const FILTERS: Array<{ id: 'ALL' | HonorItem['category']; label: string }> = [
  { id: 'ALL', label: '--all' },
  { id: 'ICPC', label: '--icpc' },
  { id: 'CCPC', label: '--ccpc' },
  { id: 'CCCC', label: '--cccc' },
  { id: 'LANQIAO', label: '--lanqiao' },
]

export function HonorsSection() {
  const [filter, setFilter] = useState<'ALL' | HonorItem['category']>('ALL')

  const filtered =
    filter === 'ALL' ? HONORS_LIST : HONORS_LIST.filter((item) => item.category === filter)

  return (
    <section id="honors" className="section">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <div className="term-cmd-line">
              <span className="t-green">acmer@cqupt</span>:<span className="t-dim">~/acm</span>${' '}
              <span>grep -i {filter.toLowerCase()} ./honors.log</span>
            </div>
            <h2 className="section-title"># 赛场荣光 · 竞赛战绩</h2>
            <p className="section-subtitle">
              &gt; 一机三人，五小时鏖战，每一次 Accepted 都是南山代码人写下的日志。
            </p>
          </div>

          <div className="filter-pills" role="group" aria-label="赛事筛选">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-pill ${filter === f.id ? 'is-active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="honors-grid">
          {filtered.map((honor) => (
            <article key={honor.id} className={`honor-card medal-${honor.medal}`}>
              <div className="honor-card__top">
                <span className="honor-category">[{honor.category}]</span>
                <span className={`honor-medal tag-${honor.medal}`}>
                  {honor.medal.toUpperCase()}
                </span>
              </div>

              <div className="honor-card__award">
                <span className="t-green">&gt;</span>
                <strong>{honor.award}</strong>
              </div>

              <h3 className="honor-card__title">{honor.competition}</h3>
              <p className="honor-card__note">{honor.note}</p>
              <div className="honor-season">// {honor.season}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
