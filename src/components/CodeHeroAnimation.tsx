import { useEffect, useMemo, useState } from 'react'
import { HERO_CODE_SNIPPETS, type CodeSnippet } from '../data/acmData'

type Phase = 'typing' | 'compiling' | 'judging' | 'accepted'

interface Token {
  type: 'plain' | 'keyword' | 'type' | 'macro' | 'string' | 'number' | 'comment' | 'func'
  text: string
}

const CPP_KEYWORDS = new Set([
  'using',
  'namespace',
  'constexpr',
  'struct',
  'void',
  'for',
  'const',
  'auto',
  'if',
  'return',
  'while',
  'continue',
  'template',
  'typename',
  'nullptr',
  'false',
  'true',
])

const CPP_TYPES = new Set([
  'int',
  'll',
  'string',
  'vector',
  'pair',
  'priority_queue',
  'greater',
  'Coder',
  'P',
  'T',
  'SegTree',
])

function tokenizeCppLine(line: string): Token[] {
  const tokens: Token[] = []
  const trimmed = line.trimStart()

  if (trimmed.startsWith('#')) {
    return [{ type: 'macro', text: line }]
  }

  let i = 0
  while (i < line.length) {
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', text: line.slice(i) })
      break
    }
    if (line[i] === '"') {
      let j = i + 1
      while (j < line.length && (line[j] !== '"' || line[j - 1] === '\\')) {
        j++
      }
      tokens.push({ type: 'string', text: line.slice(i, j + 1) })
      i = j + 1
      continue
    }
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[a-zA-Z_]/.test(line[i - 1]))) {
      let j = i
      while (j < line.length && /[0-9eE.xXa-fA-F]/.test(line[j])) j++
      tokens.push({ type: 'number', text: line.slice(i, j) })
      i = j
      continue
    }
    if (/[a-zA-Z_]/.test(line[i])) {
      let j = i
      while (j < line.length && /[a-zA-Z0-9_]/.test(line[j])) j++
      const word = line.slice(i, j)
      if (CPP_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', text: word })
      } else if (CPP_TYPES.has(word)) {
        tokens.push({ type: 'type', text: word })
      } else if (line[j] === '(') {
        tokens.push({ type: 'func', text: word })
      } else {
        tokens.push({ type: 'plain', text: word })
      }
      i = j
      continue
    }
    tokens.push({ type: 'plain', text: line[i] })
    i++
  }

  return tokens
}

export function CodeHeroAnimation() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [phase, setPhase] = useState<Phase>('typing')
  const [passedTests, setPassedTests] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const snippet: CodeSnippet = HERO_CODE_SNIPPETS[activeIdx]
  const totalChars = snippet.code.length

  const selectSnippet = (idx: number) => {
    setActiveIdx(idx)
    setCharCount(0)
    setPhase('typing')
    setPassedTests(0)
    setIsPaused(false)
  }

  const triggerRunNow = () => {
    setIsPaused(false)
    setCharCount(totalChars)
    setPassedTests(0)
    setPhase('compiling')
  }

  const restartTyping = () => {
    setIsPaused(false)
    setCharCount(0)
    setPassedTests(0)
    setPhase('typing')
  }

  useEffect(() => {
    if (isPaused) return

    if (phase === 'typing') {
      if (charCount >= totalChars) {
        const t = setTimeout(() => setPhase('compiling'), 260)
        return () => clearTimeout(t)
      }
      const step = snippet.code[charCount] === '\n' ? 1 : 3
      const delay = snippet.code[charCount] === '\n' ? 40 : 16
      const t = setTimeout(() => {
        setCharCount((c) => Math.min(c + step, totalChars))
      }, delay)
      return () => clearTimeout(t)
    }

    if (phase === 'compiling') {
      const t = setTimeout(() => {
        setPassedTests(0)
        setPhase('judging')
      }, 600)
      return () => clearTimeout(t)
    }

    if (phase === 'judging') {
      if (passedTests >= 10) {
        const t = setTimeout(() => setPhase('accepted'), 180)
        return () => clearTimeout(t)
      }
      const t = setTimeout(() => {
        setPassedTests((n) => n + 1)
      }, 90)
      return () => clearTimeout(t)
    }

    if (phase === 'accepted') {
      const t = setTimeout(() => {
        const nextIdx = (activeIdx + 1) % HERO_CODE_SNIPPETS.length
        setActiveIdx(nextIdx)
        setCharCount(0)
        setPassedTests(0)
        setPhase('typing')
      }, 4200)
      return () => clearTimeout(t)
    }
  }, [activeIdx, charCount, isPaused, passedTests, phase, snippet.code, totalChars])

  const visibleCode = snippet.code.slice(0, charCount)
  const lines = useMemo(() => visibleCode.split('\n'), [visibleCode])
  const allLinesCount = useMemo(() => snippet.code.split('\n').length, [snippet.code])
  const currentLineNum = lines.length
  const currentColNum = (lines[lines.length - 1]?.length ?? 0) + 1
  const progressPct = Math.round((charCount / totalChars) * 100)

  const vimMode =
    phase === 'typing'
      ? isPaused
        ? 'PAUSED'
        : 'INSERT'
      : phase === 'compiling'
        ? 'BUILD'
        : phase === 'judging'
          ? 'JUDGE'
          : 'ACCEPTED'

  return (
    <div className="code-stage" aria-label="CQUPT ACM Neovim 与在线评测终端演示">
      <div className={`ide-window ${phase === 'accepted' ? 'is-accepted' : ''}`}>
        {/* Tmux / Neovim Top Bar */}
        <div className="ide-header">
          <div className="ide-header-top">
            <div className="ide-title-tag">
              <span className="t-green">[tmux]</span>
              <span>nvim {snippet.filename}</span>
            </div>

            <div className="ide-controls">
              <button
                type="button"
                className="ide-cmd-btn"
                onClick={() => setIsPaused((p) => !p)}
                title={isPaused ? '继续动画' : '暂停动画'}
              >
                {isPaused ? 'PLAY' : 'PAUSE'}
              </button>
              <button
                type="button"
                className="ide-cmd-btn"
                onClick={restartTyping}
                title="重新键入代码"
              >
                RESET
              </button>
              <button
                type="button"
                className="ide-run-btn"
                onClick={triggerRunNow}
                title="立即编译评测"
              >
                :RUN
              </button>
            </div>
          </div>

          <div className="ide-tabs" role="tablist" aria-label="算法代码模板切换">
            {HERO_CODE_SNIPPETS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className={`ide-tab ${idx === activeIdx ? 'is-active' : ''}`}
                onClick={() => selectSnippet(idx)}
              >
                <span>{idx + 1}:{item.filename}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Code Viewport */}
        <div className="ide-body">
          <div className="ide-code-scroll">
            {lines.map((line, idx) => {
              const isCurrent = idx === lines.length - 1
              const tokens = tokenizeCppLine(line)
              return (
                <div
                  key={idx}
                  className={`code-line ${isCurrent && phase === 'typing' ? 'is-active-line' : ''}`}
                >
                  <span className="line-num">{String(idx + 1).padStart(2, ' ')}</span>
                  <span className="line-content">
                    {tokens.map((tok, tIdx) => (
                      <span key={tIdx} className={`tok-${tok.type}`}>
                        {tok.text}
                      </span>
                    ))}
                    {isCurrent && phase === 'typing' && (
                      <span className="typing-caret" aria-hidden="true" />
                    )}
                  </span>
                </div>
              )
            })}

            {Array.from({ length: Math.max(0, allLinesCount - lines.length) }).map((_, i) => (
              <div key={`pad-${i}`} className="code-line is-empty" aria-hidden="true">
                <span className="line-num">~</span>
                <span className="line-content">&nbsp;</span>
              </div>
            ))}
          </div>
        </div>

        {/* Vim Statusline */}
        <div className="vim-statusline">
          <div className="vim-status-left">
            <span className={`vim-mode mode-${phase}`}>{vimMode}</span>
            <span className="vim-file">{snippet.problemId} · {snippet.problemName}</span>
          </div>
          <div className="vim-status-right">
            <span>{snippet.complexity}</span>
            <span>Ln {currentLineNum}, Col {currentColNum}</span>
            <span>{progressPct}%</span>
          </div>
        </div>

        {/* Bottom Tmux Split: Online Judge Terminal */}
        <div className={`judge-panel phase-${phase}`}>
          <div className="judge-header">
            <span className="judge-title">
              <span className="t-green">$</span> ./cqupt-judge --std=c++20 -O2 {snippet.filename}
            </span>
            <span className={`judge-badge state-${phase}`}>
              {phase === 'typing' && `[EDIT ${progressPct}%]`}
              {phase === 'compiling' && '[COMPILING]'}
              {phase === 'judging' && `[TEST ${passedTests}/10]`}
              {phase === 'accepted' && '[ACCEPTED 100/100]'}
            </span>
          </div>

          <div className="testcase-strip" aria-label="测试点评测进度">
            {Array.from({ length: 10 }).map((_, idx) => {
              const testNum = idx + 1
              const passed = phase === 'accepted' || (phase === 'judging' && testNum <= passedTests)
              const running = phase === 'judging' && testNum === passedTests + 1
              return (
                <div
                  key={testNum}
                  className={`tc-pill ${passed ? 'is-ac' : ''} ${running ? 'is-running' : ''}`}
                >
                  <span className="tc-id">#{String(testNum).padStart(2, '0')}</span>
                  <span className="tc-state">{passed ? 'AC' : running ? '..' : '--'}</span>
                </div>
              )
            })}
          </div>

          <div className="judge-footer">
            {phase === 'accepted' ? (
              <div className="judge-ac-banner">
                <span className="judge-ac-main">
                  [OK] {snippet.outputLines[2].trim()}
                </span>
                <span className="judge-metrics">
                  TIME:{snippet.runtime} | MEM:{snippet.memory}
                </span>
              </div>
            ) : (
              <div className="judge-log-line">
                <span className="t-green">&gt;</span>
                <span>
                  {phase === 'typing' && `writing ${snippet.filename} (${snippet.title})...`}
                  {phase === 'compiling' && snippet.outputLines[0].replace(/^>\s*/, '')}
                  {phase === 'judging' &&
                    `running testcases #01..#10 (${passedTests * 10}% passed)`}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
