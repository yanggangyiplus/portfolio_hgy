import Link from "next/link";
import { me, profile, type Line } from "@/content/site";

function Block({ label, lines }: { label: string; lines: Line[] }) {
  return (
    <div className="cols about-block">
      <p className="small gray">{label}</p>
      <ul className="timeline">
        {lines.map((l) => (
          <li key={l.title}>
            <span className="small gray">{l.period}</span>
            <div>
              <b>{l.title}</b>{l.org && <span className="gray"> {l.org}</span>}
              {l.note && <p className="gray">{l.note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const metadata = { title: "About | HAN GA YEONG" };

export default function About() {
  return (
    <>
      <header className="top small">
        <nav><Link href="/#work">Work</Link><Link href="/#archive">Archive</Link><Link href="/about">About</Link><a href="#contact">Contact</a></nav>
        <Link href="/" className="display logo" style={{ textDecoration: "none" }}>HGY</Link>
        <div className="right"><a href={me.github}>GitHub</a><a href={`mailto:${me.email}`}>Mail</a></div>
      </header>

      <section className="wrap">
        <h1 className="display h2" style={{ marginTop: 64 }}>About</h1>
        <div className="cols about-block">
          <p className="small gray">Profile</p>
          <div className="profile">
            {/* 이력서 증명사진. 원본 해상도가 320x412 라 더 크게 늘리지 않는다 */}
            <img src="/me.jpg" alt="한가영 프로필 사진" width={240} height={309} className="photo" />
            <div>
            <p className="about-name">{profile.nameKo} <span className="display">{me.name}</span></p>
            <p className="gray">{me.role}, 신입</p>
            {profile.intro.map((t) => <p key={t} style={{ marginTop: 16 }}>{t}</p>)}
          </div>
          </div>
        </div>
        <Block label="Career" lines={profile.career} />
        <Block label="Education" lines={profile.education} />
        <Block label="Language" lines={profile.languages} />
        <div className="cols about-block">
          <p className="small gray">Skills</p>
          <ul className="timeline">
            {profile.skills.map((s) => (
              <li key={s.title}><span className="small gray">{s.title}</span><p>{s.note}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <footer id="contact" className="foot">
        <div className="links small"><a href={`mailto:${me.email}`}>{me.email}</a><a href={me.github}>GitHub</a></div>
        <div className="display wordmark">HGY</div>
        <p className="small gray right">2026 Han Ga Yeong</p>
      </footer>
    </>
  );
}
