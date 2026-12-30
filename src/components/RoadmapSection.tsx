import { useState } from 'react'
import { TRAINING_ROADMAP } from '../data/acmData'

export function RoadmapSection() {
  const [activeStage, setActiveStage] = useState(0)
  const current = TRAINING_ROADMAP[activeStage]

  return (
    <section id="roadmap" className="section section--alt">
      <div className="container">
        <div className="section-head">
          <div className="term-cmd-line">
            <span className="t-green">acmer@cqupt</span>:<span className="t-dim">~/acm</span>${' '}
            <span>tree ./training-roadmap/</span>
          </div>
          <h2 className="section-title"># 四阶进阶培养体系</h2>
          <p className="section-subtitle">
            &gt; 从大一零基础语法到出征 ICPC / CCPC 区域赛，点击下方目录查看各阶段技能树。
          </p>
        </div>

        <div className="roadmap-layout">
          <div className="roadmap-tabs" role="tablist" aria-label="培养阶段选择">
            {TRAINING_ROADMAP.map((item, idx) => (
              <button
                key={item.stage}
                type="button"
                role="tab"
                aria-selected={idx === activeStage}
                className={`roadmap-tab ${idx === activeStage ? 'is-active' : ''}`}
                onClick={() => setActiveStage(idx)}
              >
                <div className="roadmap-tab__head">
                  <span className="roadmap-tab__stage">
                    {idx === activeStage ? '[*]' : '[ ]'} {item.stage}
                  </span>
                  <span className="roadmap-tab__level">{item.level}</span>
                </div>
                <div className="roadmap-tab__title">{item.title}</div>
                <div className="roadmap-tab__period">{item.period}</div>
              </button>
            ))}
          </div>

          <div className="roadmap-detail">
            <div className="roadmap-detail__bar">
              <span>$ cat ./roadmap/stage_0{activeStage + 1}.md</span>
              <span className="t-green">TARGET: {current.targetRating}</span>
            </div>

            <div className="roadmap-detail__body">
              <div className="roadmap-detail__header">
                <span className="roadmap-badge">
                  [{current.stage}] {current.level} · {current.period}
                </span>
                <h3>{current.title}</h3>
              </div>

              <p className="roadmap-detail__summary">{current.summary}</p>

              <div className="roadmap-topics">
                <div className="roadmap-topics__label">./skills/</div>
                <ul className="roadmap-tree">
                  {current.topics.map((topic, idx) => (
                    <li key={topic}>
                      <span className="t-dim">
                        {idx === current.topics.length - 1 ? '└── ' : '├── '}
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="roadmap-milestone">
                <span className="milestone-label">[MILESTONE]</span>
                <p>{current.milestone}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
