import { HERO_STATS } from '../data/acmData'
import { AlgorithmCanvas } from './AlgorithmCanvas'
import { CodeHeroAnimation } from './CodeHeroAnimation'

export function HeroSection() {
  return (
    <section id="home" className="hero">
      <AlgorithmCanvas />
      <div className="hero__scanlines" aria-hidden="true" />

      <div className="container hero__content">
        <div className="hero__layout">
          <div className="hero__copy">
            <div className="term-cmd-line">
              <span className="t-green">acmer@cqupt</span>:<span className="t-dim">~/acm</span>${' '}
              <span>cat ./README.md</span>
            </div>

            <div className="hero__status-bar">
              <span className="status-sq" />
              <span>STATUS: RECRUITING</span>
              <span className="t-muted">|</span>
              <span>ICPC / CCPC / CCCC / LANQIAO</span>
            </div>

            <h1 className="hero__title">
              <span className="hero__title-kicker"># CQUPT_ACM_ASSOCIATION</span>
              重庆邮电大学
              <br />
              <span className="hero__title-inv">ACM 协会</span>
              <span className="block-cursor block-cursor--lg" aria-hidden="true" />
            </h1>

            <p className="hero__desc">
              &gt; 扎根重庆邮电大学南山之巅，面向全校热爱算法与编程的同学。无论你是刚写下第一行{' '}
              <code>Hello World</code> 的大一萌新，还是瞄准 <strong>ICPC / CCPC 区域赛奖牌</strong>
              的进阶选手，这里都是你的主场。
            </p>

            <div className="hero__kv-box">
              <div className="kv-row">
                <span className="kv-key">CAMPUS</span>
                <span className="kv-val">重庆邮电大学 · 南岸区崇文路 2 号</span>
              </div>
              <div className="kv-row">
                <span className="kv-key">STACK</span>
                <span className="kv-val">C++20 / Algorithms / Data Structures / OJ</span>
              </div>
              <div className="kv-row">
                <span className="kv-key">MOTTO</span>
                <span className="kv-val t-green">&quot;Read the problem. Think twice. Code once. AC.&quot;</span>
              </div>
            </div>

            <div className="hero__cta-row">
              <a href="#join" className="btn btn--primary btn--lg">
                <span>$ ./join_acm.sh</span>
              </a>
              <a href="#roadmap" className="btn btn--ghost btn--lg">
                <span>$ tree ./roadmap</span>
              </a>
            </div>
          </div>

          <div className="hero__visual">
            <CodeHeroAnimation />
          </div>
        </div>

        <div className="hero__stats" aria-label="协会核心数据">
          {HERO_STATS.map((stat, idx) => (
            <div key={stat.label} className="stat-card">
              <div className="stat-card__idx">METRIC_0{idx + 1}</div>
              <div className="stat-card__value">{stat.value}</div>
              <div className="stat-card__label">{stat.label}</div>
              <div className="stat-card__detail">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
