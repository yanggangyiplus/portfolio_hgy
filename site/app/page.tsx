import Link from "next/link";
import { me, cases, archive } from "@/content/site";

const band = `${me.role} ■ VISION ■ DATA ■ DEPLOY ■ `;

function Frame({ label = "IMAGE", src }: { label?: string; src?: string }) {
  if (src) return <div className="frame thumb" aria-hidden><img src={src} alt="" /></div>;
  return <div className="frame" aria-hidden><span className="small">{label}</span></div>;
}

export default function Home() {
  return (
    <>
      <header className="top small">
        <nav><a href="#work">Work</a><a href="#archive">Archive</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        <span className="display logo">HGY</span>
        <div className="right"><a href={me.github}>GitHub</a><a href={`mailto:${me.email}`}>Mail</a></div>
      </header>

      <section className="hero">
        {/* SVG 글자는 화면 폭에 맞춰 늘고 줄어서 이름이 잘리지 않는다 */}
        <svg className="display wordmark" viewBox="0 0 1000 118" role="img" aria-label={me.name}>
          <text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="128">{me.name}</text>
        </svg>
        {/* 세 장을 겹쳐 두고 3초마다 차례로 보여 준다 (globals.css .slides) */}
        <div className="frame thumb slides" aria-hidden>
          {[1, 2, 3].map((n) => <img key={n} src={`/hero-${n}.jpg`} alt="" style={{ "--n": n - 1 } as React.CSSProperties} />)}
        </div>
        <div className="dots" aria-hidden>
          {[0, 1, 2].map((n) => <span key={n} style={{ "--n": n } as React.CSSProperties} />)}
        </div>
        <div className="about">
          {/* 단어마다 순서 --i 를 주고, 스크롤에 맞춰 회색에서 흰색으로 차오르게 한다 (globals.css .one span) */}
          <h1 className="one">{me.oneLiner.split(/(\s+)/).map((w, i) => (/\s/.test(w) ? w : <span key={i} style={{ "--i": i / 2 } as React.CSSProperties}>{w}</span>))}</h1>
          <ul className="strengths">
            {me.strengths.map((s, i) => (
              <li key={s.title}><span className="small gray">0{i + 1}</span><b>{s.title}</b><span className="gray">{s.proof}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <div className="band section" aria-label={me.role}>
        <div className="track display" aria-hidden><span>{band.repeat(3)}</span><span>{band.repeat(3)}</span></div>
      </div>

      <section id="work" className="wrap section">
        <h2 className="display h2">Work</h2>
        <div className="work">
          {cases.filter((c) => !c.extra).map((c, i) => (
            <Link key={c.slug} href={`/cases/${c.slug}`} className={`card c${i + 1}`}>
              <Frame src={c.thumb} />
              <span className="small no">{c.no}</span>
              <div className="cap"><b>{c.title}</b><span className="gray">{c.sub}</span></div>
            </Link>
          ))}
          <ol className="list">
            {cases.filter((c) => !c.extra).map((c) => (
              <li key={c.slug}><sup>{c.no}</sup><Link href={`/cases/${c.slug}`}>{c.title}</Link></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="archive" className="wrap section">
        <h2 className="display h2">Archive</h2>
        {archive.map((g) => (
          <div key={g.group} className="group">
            <div><p className="display" style={{ fontSize: 16, lineHeight: 1.3 }}>{g.group}</p><p className="small gray" style={{ marginTop: 8 }}>{g.period}</p></div>
            <ul className="rows">
              {g.items.map((it) => {
                const href = it.caseSlug ? `/cases/${it.caseSlug}` : it.link;
                return (
                  <li key={it.name}>
                    <span className="name">{href ? <a href={href}>{it.name}</a> : it.name}</span>
                    <span className="small gray">{it.period}<br />{it.team}</span>
                    <span>{it.desc}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      <section id="about" className="wrap section">
        <h2 className="display h2">About</h2>
        <div className="cols">
          <p className="small gray">Who</p>
          <div>
            <p>패션디자인을 전공하고 카페 두 곳을 직접 운영했습니다.</p>
            <p style={{ marginTop: 16 }}>2025년부터 AI 부트캠프와 로보틱스 과정, AI 네이티브 커리어 캠프에서 비전 모델과 AI 서비스를 만들고 있습니다.</p>
          </div>
        </div>
        <div className="cols" style={{ marginTop: 48 }}>
          <p className="small gray">Tools</p>
          <p>Python, PyTorch, OpenCV, YOLO, SAM 3, ROS 2, FastAPI, PostgreSQL, Docker, Next.js<br />
            <span className="gray">Claude Code로 개발하고, AI에게 맡긴 일과 직접 고친 점을 위임 로그로 남깁니다.</span></p>
        </div>
        <div className="more-row"><Link href="/about" className="more">이력서 더보기</Link><a href="/hangayeong-resume.pdf" download className="more dl">이력서 PDF 다운로드</a><a href="/hangayeong-portfolio.pdf" download className="more dl">포트폴리오 PDF 다운로드</a></div>
      </section>

      <footer id="contact" className="foot">
        <div className="links small"><a href={`mailto:${me.email}`}>{me.email}</a><a href={me.github}>GitHub</a></div>
        <div className="display wordmark">HGY</div>
        <p className="small gray right">2026 Han Ga Yeong</p>
      </footer>
    </>
  );
}
