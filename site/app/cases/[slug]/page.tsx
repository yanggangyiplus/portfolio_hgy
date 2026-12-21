import { readFileSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { cases } from "@/content/site";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

// 원고 맨 위의 작성용 메모(> 로 시작하는 줄)는 사이트에 보이지 않게 뺀다
function load(file: string) {
  const md = readFileSync(path.join(process.cwd(), "content/cases", file), "utf8");
  const firstSection = md.indexOf("\n## ");
  const head = md.slice(0, firstSection).split("\n").filter((l) => !l.startsWith(">")).join("\n");
  return marked.parse(head + md.slice(firstSection), { async: false });
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = cases.find((x) => x.slug === slug);
  if (!c) notFound();
  return (
    <div className={c.theme ? `themed theme-${c.theme}` : undefined}>
      <div className="progress" aria-hidden />
      <header className="top small">
        <nav><Link href="/#work">Work</Link></nav>
        <Link href="/" className="display logo" style={{ textDecoration: "none" }}>HGY</Link>
        <div className="right"><span className="gray">{c.tag}</span></div>
      </header>
      {c.theme === "spacelog" && (
        <section className="sl-hero">
          <img src="/cases/spacelog/planet.webp" alt="" className="sl-planet" />
          <img src="/cases/spacelog/logo.svg" alt="spacelog" className="sl-logo" />
          <p>{c.tagline}</p>
          <img src="/cases/spacelog/astronaut.webp" alt="" className="sl-astro" />
        </section>
      )}
      {c.theme === "always" && (
        <section className="aw-hero">
          <span className="aw-disc" aria-hidden />
          <p className="aw-title" role="img" aria-label="Always with">Always with<span /></p>
          <p>{c.tagline}</p>
        </section>
      )}
      <article className="case">
        {!c.theme && <div className="frame" style={{ marginTop: 32 }}><span className="small">IMAGE</span></div>}
        <div dangerouslySetInnerHTML={{ __html: load(c.file) }} />
      </article>
      <footer className="foot"><Link className="small" href="/#work">다른 프로젝트 보기</Link><span /><span /></footer>
    </div>
  );
}
