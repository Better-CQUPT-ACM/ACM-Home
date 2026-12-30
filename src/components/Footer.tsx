const EXTERNAL_LINKS = [
  { label: 'codeforces.com', href: 'https://codeforces.com' },
  { label: 'atcoder.jp', href: 'https://atcoder.jp' },
  { label: 'luogu.com.cn', href: 'https://www.luogu.com.cn' },
  { label: 'oi-wiki.org', href: 'https://oi-wiki.org' },
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="brand">
            <span className="brand__session">[CQUPT-ACM]</span>
            <span className="footer__cn">重庆邮电大学 ACM 协会</span>
          </div>
          <p className="footer__tagline">
            &gt; 立足重邮南山，以算法连接热爱，以代码书写未来。
          </p>
        </div>

        <div className="footer__links">
          <div className="footer__links-head">$ cat ./bookmarks.txt</div>
          <div className="footer__link-grid">
            {EXTERNAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="footer__link"
              >
                [{link.label}]
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer__tmux">
        <div className="container footer__tmux-inner">
          <span className="tmux-pill">[0] cqupt-acm*</span>
          <span>© {new Date().getFullYear()} CQUPT ACM · 重庆市南岸区崇文路 2 号</span>
          <span className="tmux-right">UTF-8 | C++20 | TTY0</span>
        </div>
      </div>
    </footer>
  )
}
