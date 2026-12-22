// DESIGN.md 7장: 표에 없는 값을 새로 만들지 않는다.
// 색은 globals.css의 토큰에서만 정의하고, 컴포넌트 CSS에는 hex/rgb/hsl 값을 쓰지 않는다.
// 굵기는 400·500만, 그림자·그라데이션·흐림 효과는 쓰지 않는다.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "src";
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  statSync(p).isDirectory() ? walk(p) : p.endsWith(".css") && files.push(p);
});
walk(root);

const rules = [
  [/#[0-9a-f]{3,8}\b/i, "색 값은 globals.css 토큰으로"],
  [/\b(rgb|rgba|hsl|hsla)\(/i, "색 값은 globals.css 토큰으로"],
  [/font-weight:\s*(?!400|500|inherit)\d+/i, "굵기는 400·500만"],
  [/box-shadow|text-shadow|gradient\(|backdrop-filter|filter:\s*blur/i, "그림자·그라데이션·흐림 금지"],
];
let bad = 0;
for (const f of files) {
  const isTokens = f.endsWith("globals.css");
  readFileSync(f, "utf8").split("\n").forEach((line, i) => {
    for (const [re, msg] of rules) {
      if (isTokens && msg.startsWith("색")) continue;
      if (re.test(line)) { bad++; console.error(`${f}:${i + 1}  ${msg}  →  ${line.trim()}`); }
    }
  });
}
if (bad) { console.error(`\n${bad}개 위반`); process.exit(1); }
console.log(`토큰 검사 통과 (${files.length}개 파일)`);
