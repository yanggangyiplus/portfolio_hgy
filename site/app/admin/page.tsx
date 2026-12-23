import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import jd from "@/content/jd.json";

export const metadata = { title: "Admin | HAN GA YEONG", robots: { index: false, follow: false } };

const COOKIE = "hgy_admin";
// 쿠키에는 비밀번호 대신 해시를 둔다. ADMIN_PASSWORD 가 없으면 아무도 못 들어간다
const token = (pw: string) => createHash("sha256").update("hgy-admin:" + pw).digest("hex");

function allowed(value: string | undefined) {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw || !value) return false;
  const a = Buffer.from(value), b = Buffer.from(token(pw));
  return a.length === b.length && timingSafeEqual(a, b);
}

async function login(formData: FormData) {
  "use server";
  const tried = token(String(formData.get("password") ?? ""));
  if (!allowed(tried)) {
    // shortcut: 시도 횟수 제한 없이 1초만 늦춘다. 공고 원문 말고 더 민감한 것을 두게 되면 제한을 넣을 것
    await new Promise((r) => setTimeout(r, 1000));
    redirect("/admin?e=1");
  }
  (await cookies()).set(COOKIE, tried, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/admin", maxAge: 60 * 60 * 24 * 30 });
  redirect("/admin");
}

async function logout() {
  "use server";
  (await cookies()).set(COOKIE, "", { path: "/admin", maxAge: 0 });
  redirect("/admin");
}

const MARK = { strong: "⭕", weak: "△", none: "❌" } as const;
type Verdict = keyof typeof MARK;
const skillOf = (id: string) => jd.skills.find((s) => s.id === id)!;

export default async function Admin({ searchParams }: { searchParams: Promise<{ e?: string; tab?: string; c?: string | string[] }> }) {
  const ok = allowed((await cookies()).get(COOKIE)?.value);
  const q = await searchParams;
  const failed = q.e === "1";

  if (!ok) {
    return (
      <main className="admin">
        <h1 className="display">ADMIN</h1>
        <form action={login} className="admin-login">
          <label htmlFor="password" className="small gray">비밀번호</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required autoFocus />
          <button type="submit">들어가기</button>
          {failed && <p role="alert">비밀번호가 맞지 않습니다.</p>}
        </form>
      </main>
    );
  }

  const tab = q.tab === "compare" || q.tab === "skills" ? q.tab : "posts";
  // 비교할 공고는 주소의 c 값으로 고른다. 고르지 않으면 전부
  const picked = [q.c ?? []].flat().map(Number);
  const chosen = picked.length ? jd.postings.filter((p) => picked.includes(p.id)) : jd.postings;
  const Mark = ({ v }: { v: string }) => <i className={v === "weak" ? "tri" : undefined}>{MARK[v as Verdict]}</i>;
  const tabs = [["posts", "공고"], ["compare", "비교"], ["skills", "내 역량"]] as const;

  return (
    <main className="admin case">
      <header className="admin-top">
        <h1 className="display">ADMIN</h1>
        <div><Link href="/" className="small">사이트로</Link><form action={logout}><button type="submit" className="small">나가기</button></form></div>
      </header>
      <nav className="admin-tabs">
        {tabs.map(([id, label]) => <Link key={id} href={`/admin?tab=${id}`} aria-current={tab === id ? "page" : undefined}>{label}</Link>)}
      </nav>

      {tab === "posts" && (
        <form action="/admin" method="get">
          <input type="hidden" name="tab" value="compare" />
          <p className="gray small">공고 {jd.postings.length}개. 문장은 {jd.checked}에 확인한 것이라 지원 전에 원문을 다시 봅니다. 비교할 공고를 체크하고 아래 버튼을 누르세요.</p>
          {jd.postings.map((p) => {
            const skills = p.skills.map(skillOf);
            const count = (v: Verdict) => skills.filter((s) => s.verdict === v).length;
            return (
              <div key={p.id} className="admin-post">
                <input type="checkbox" name="c" value={p.id} aria-label={`${p.company} 비교에 넣기`} />
                <details>
                  <summary>
                    <b>{p.company}</b> <span>{p.role}</span>
                    <span className="gray small">{p.level}</span>
                    <span className="admin-fit">⭕ {count("strong")} <i className="tri">△</i> {count("weak")} ❌ {count("none")}</span>
                  </summary>
                  <p><a href={p.url} target="_blank" rel="noreferrer">공고 원문 열기</a></p>
                  <h3>핵심 포인트</h3>
                  <ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul>
                  <h3>요구 역량과 내 역량</h3>
                  <ul className="admin-need">
                    {skills.map((s) => <li key={s.id}><Mark v={s.verdict} /> <b>{s.name}</b><span className="gray"> {s.verdictText}</span></li>)}
                  </ul>
                </details>
              </div>
            );
          })}
          <button type="submit" className="admin-go">선택한 공고 비교</button>
        </form>
      )}

      {tab === "compare" && (
        <>
          <p className="gray small">{picked.length ? `고른 공고 ${chosen.length}개` : "공고 전체"}를 역량별로 나란히 봅니다. 칸에 표시가 있으면 그 공고가 요구하는 역량이고, 표시는 내 판정입니다.</p>
          <table className="admin-matrix">
            <thead><tr><th>역량</th>{chosen.map((p) => <th key={p.id}>{p.company}<br /><span className="small">{p.role}</span></th>)}<th>내 판정</th></tr></thead>
            <tbody>
              {jd.skills.filter((s) => chosen.some((p) => p.skills.includes(s.id))).map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  {chosen.map((p) => <td key={p.id} className="admin-cell">{p.skills.includes(s.id) ? <Mark v={s.verdict} /> : ""}</td>)}
                  <td>{s.verdictText}{s.plan && <p className="gray small">채울 것: {s.plan}</p>}</td>
                </tr>
              ))}
              <tr>
                <td>핵심 포인트</td>
                {chosen.map((p) => <td key={p.id}><ul>{p.points.map((t) => <li key={t}>{t}</li>)}</ul></td>)}
                <td />
              </tr>
            </tbody>
          </table>
        </>
      )}

      {tab === "skills" && (
        <table>
          <thead><tr><th>역량</th><th>요구한 공고</th><th>판정</th><th>근거</th><th>채울 것</th></tr></thead>
          <tbody>
            {jd.skills.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{jd.postings.filter((p) => p.skills.includes(s.id)).map((p) => p.company).join(", ")}</td>
                <td><Mark v={s.verdict} /> {s.verdictText}</td>
                <td><ul>{s.evidence.map((e) => <li key={e}>{e}</li>)}</ul></td>
                <td>{s.plan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
