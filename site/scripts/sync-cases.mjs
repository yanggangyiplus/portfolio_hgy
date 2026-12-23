// cases/ 모듈의 원고(.md)를 사이트 안으로 복사한다. 원고는 cases/ 에서만 고친다.
// Vercel 빌드처럼 상위 폴더가 없으면 이미 복사해 둔 파일을 그대로 쓴다.
import { cpSync, existsSync } from "node:fs";
const src = new URL("../../cases/", import.meta.url);
const dst = new URL("../content/cases/", import.meta.url);
if (existsSync(src)) {
  for (const f of ["case-1.md", "case-2.md", "robot.md", "always-plan.md", "lih.md"]) cpSync(new URL(f, src), new URL(f, dst));
  // 4차 소개는 plan/ 모듈의 원고를 쓴다
  const plan = new URL("../../plan/final.md", import.meta.url);
  if (existsSync(plan)) cpSync(plan, new URL("final.md", dst));
  // 관리자 화면의 공고와 역량 데이터는 jd/ 모듈의 것을 쓴다
  const jd = new URL("../../jd/postings.json", import.meta.url);
  if (existsSync(jd)) cpSync(jd, new URL("../content/jd.json", import.meta.url));
  console.log("cases 복사 완료");
} else {
  console.log("cases/ 없음 — content/cases 의 사본 사용");
}
