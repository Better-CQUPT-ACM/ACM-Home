import { useState, type FormEvent } from 'react'
import { JOIN_INFO } from '../data/acmData'

interface TermEntry {
  cmd: string
  lines: string[]
  tone?: 'normal' | 'ac' | 'err'
}

const INITIAL_HISTORY: TermEntry[] = [
  {
    cmd: 'cat ./recruitment.conf',
    lines: [
      'ORG      = 重庆邮电大学 ACM 协会 (CQUPT ACM)',
      `QQ_GROUP = ${JOIN_INFO.qqGroup}`,
      `OJ_URL   = ${JOIN_INFO.ojUrl}`,
      'REQUIRE  = 不限学院与年级 · 零基础友好 · 热爱算法与编程',
      'STATUS   = OPEN_FOR_NEW_MEMBERS [OK]',
    ],
    tone: 'ac',
  },
]

const QUICK_CMDS = ['help', 'qq', 'oj', 'whoami', 'clear']

export function JoinSection() {
  const [copied, setCopied] = useState(false)
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<TermEntry[]>(INITIAL_HISTORY)

  const handleCopyQQ = async () => {
    try {
      await navigator.clipboard.writeText('123456789')
    } catch {
      // Fallback handled by state feedback
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return

    if (cmd === 'clear') {
      setHistory([])
      return
    }

    let entry: TermEntry
    if (cmd === 'help') {
      entry = {
        cmd: raw,
        lines: [
          'Available commands:',
          '  qq      -> 查看招新交流 QQ 群号',
          '  oj      -> 查看协会在线评测平台入口',
          '  whoami  -> 查看你的 ACMer 身份',
          '  clear   -> 清空当前终端输出',
        ],
      }
    } else if (cmd === 'qq') {
      entry = {
        cmd: raw,
        lines: [
          `[QQ_GROUP] ${JOIN_INFO.qqGroup}`,
          '提示：点击下方 [ COPY QQ ] 按钮即可一键复制群号。',
        ],
        tone: 'ac',
      }
    } else if (cmd === 'oj') {
      entry = {
        cmd: raw,
        lines: [
          `[OJ_PORTAL] ${JOIN_INFO.ojUrl}`,
          '新生加入后可领取专属启蒙题单，开启第一个 Accepted！',
        ],
        tone: 'ac',
      }
    } else if (cmd === 'whoami') {
      entry = {
        cmd: raw,
        lines: [
          'uid=1000(future_acmer) gid=1000(cqupt_acm)',
          'status: ready to submit first AC on Nanshan.',
        ],
        tone: 'ac',
      }
    } else {
      entry = {
        cmd: raw,
        lines: [`bash: ${raw}: command not found (try typing "help")`],
        tone: 'err',
      }
    }

    setHistory((prev) => [...prev.slice(-4), entry])
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    runCommand(input)
    setInput('')
  }

  return (
    <section id="join" className="section join-section">
      <div className="container">
        <div className="join-shell">
          <div className="join-left">
            <div className="term-cmd-line">
              <span className="t-green">acmer@cqupt</span>:<span className="t-dim">~/acm</span>${' '}
              <span>./join.sh --interactive</span>
            </div>
            <h2 className="section-title"># 准备好提交你的第一个 AC 了吗？</h2>
            <p className="join-desc">&gt; {JOIN_INFO.targetAudience}</p>

            <div className="join-steps">
              {JOIN_INFO.steps.map((item) => (
                <div key={item.step} className="join-step">
                  <span className="join-step__num">[{item.step}]</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="join-terminal">
            <div className="join-terminal__bar">
              <span>[zsh] recruit@cqupt-acm:~</span>
              <span className="t-green">INTERACTIVE</span>
            </div>

            <div className="join-terminal__body">
              <div className="term-history">
                {history.map((item, idx) => (
                  <div key={idx} className="term-block">
                    <div className="term-line">
                      <span className="t-green">$</span>
                      <span>{item.cmd}</span>
                    </div>
                    <div className={`term-out tone-${item.tone ?? 'normal'}`}>
                      {item.lines.map((line, lIdx) => (
                        <div key={lIdx}>{line}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <form className="term-input-row" onSubmit={handleSubmit}>
                <label htmlFor="acm-shell-input" className="t-green">
                  $
                </label>
                <input
                  id="acm-shell-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="输入 help / qq / oj / whoami 并回车..."
                  autoComplete="off"
                  spellCheck={false}
                />
                <button type="submit" className="term-enter-btn">
                  EXEC
                </button>
              </form>

              <div className="term-quick-cmds" aria-label="快捷终端命令">
                {QUICK_CMDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    className="quick-cmd-btn"
                    onClick={() => runCommand(cmd)}
                  >
                    $ {cmd}
                  </button>
                ))}
              </div>

              <div className="term-actions">
                <button type="button" className="btn btn--primary" onClick={handleCopyQQ}>
                  {copied ? '[ COPIED: 123456789 ]' : '[ COPY QQ 招新群号 ]'}
                </button>

                <a
                  href="#home"
                  className="btn btn--ghost"
                  onClick={(e) => {
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  [ ^ TOP ]
                </a>
              </div>

              <div className="term-location">
                <span className="t-dim">ADDR:</span> {JOIN_INFO.campusLocation}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
