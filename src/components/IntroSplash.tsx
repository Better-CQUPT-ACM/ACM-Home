import { useEffect, useState } from 'react'

interface IntroSplashProps {
  onComplete: () => void
}

const BOOT_LINES = [
  { tag: '  OK  ', tone: 'ok', text: 'Started CQUPT ACM Runtime Daemon (cqupt-acm.service).' },
  { tag: '  OK  ', tone: 'ok', text: 'Mounted /mnt/nanshan/algorithms [DP, Graph, SegTree].' },
  { tag: '  OK  ', tone: 'ok', text: 'Initialized g++ 14.2 (-std=c++20 -O2) Sandbox Judge.' },
  { tag: '  OK  ', tone: 'ok', text: 'Loaded ICPC / CCPC / CCCC / Lanqiao Honor Archive.' },
  { tag: '  AC  ', tone: 'ac', text: 'All pretests passed (10/10, 12ms). Launching tty0...' },
]

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const [progress, setProgress] = useState(0)
  const [visibleLines, setVisibleLines] = useState(1)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      onComplete()
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const start = performance.now()
    const totalDuration = 1700
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const ratio = Math.min(elapsed / totalDuration, 1)
      const eased = 1 - Math.pow(1 - ratio, 2.4)
      setProgress(Math.round(eased * 100))

      const step = Math.min(BOOT_LINES.length, Math.floor(ratio * BOOT_LINES.length) + 1)
      setVisibleLines(step)

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        setExiting(true)
        setTimeout(() => {
          document.body.style.overflow = prevOverflow
          onComplete()
        }, 200)
      }
    }
    window.addEventListener('keydown', onKeyDown)

    const exitTimer = setTimeout(() => setExiting(true), 1920)
    const doneTimer = setTimeout(() => {
      document.body.style.overflow = prevOverflow
      onComplete()
    }, 2380)

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(exitTimer)
      clearTimeout(doneTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [onComplete])

  const handleSkip = () => {
    setExiting(true)
    setTimeout(() => {
      document.body.style.overflow = ''
      onComplete()
    }, 200)
  }

  const totalBlocks = 20
  const filledBlocks = Math.round((progress / 100) * totalBlocks)
  const asciiBar = `${'█'.repeat(filledBlocks)}${'░'.repeat(totalBlocks - filledBlocks)}`

  return (
    <div
      className={`intro-splash ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-label="正在启动重庆邮电大学 ACM 协会终端"
    >
      <div className="intro-crt" aria-hidden="true" />

      <div className="intro-box">
        <div className="intro-box__bar">
          <span>TTY0 // CQUPT-ACM-OS 2026.1 LTS</span>
          <button type="button" className="intro-skip" onClick={handleSkip}>
            [ESC:SKIP]
          </button>
        </div>

        <div className="intro-box__body">
          <div className="intro-header-line">
            <span className="t-green">root@cqupt-acm</span>:<span className="t-dim">~#</span>{' '}
            <span>./boot.sh --mode=acm-home</span>
          </div>

          <pre className="intro-ascii" aria-hidden="true">
{`  ___ ___  _   _ ___ _____    _   ___ __  __ 
 / __/ _ \\| | | | _ \\_   _|  /_\\ / __|  \\/  |
| (_| (_) | |_| |  _/ | |   / _ \\ (__| |\\/| |
 \\___\\__\\_\\\\___/|_|   |_|  /_/ \\_\\___|_|  |_|`}
          </pre>

          <div className="intro-subtitle">
            &gt; 重庆邮电大学 ACM 协会 · Competitive Programming Community
          </div>

          <div className="intro-logs">
            {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
              <div key={i} className="intro-log-row">
                <span className={`intro-tag tone-${line.tone}`}>[{line.tag}]</span>
                <span className="intro-log-msg">{line.text}</span>
              </div>
            ))}
          </div>

          <div className="intro-bar-row">
            <span className="t-dim">BOOT</span>
            <span className={`intro-ascii-bar ${progress === 100 ? 'is-done' : ''}`}>
              [{asciiBar}]
            </span>
            <span className="intro-pct">{String(progress).padStart(3, '0')}%</span>
            <span className="block-cursor" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  )
}
