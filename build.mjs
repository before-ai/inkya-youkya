#!/usr/bin/env node
// index.html(正本)から GitHub Pages 用の docs/index.html を書き出す。OG タグを足し、アーティファクト専用 meta を外す。
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const URL_ = "https://before-ai.github.io/inkya-youkya/";
const DESC = "全11問・約1分。針が振れて陽キャ度が出る遊びの診断。ひとつだけ、答えると即アウトの質問がある。";
let s = readFileSync(join(here, "index.html"), "utf8");
if (!s.includes('<meta name="claude:viewport-fit-sides" content="cover">')) throw new Error("index.html の形が想定とちがいます");
s = s.replace('<meta name="claude:viewport-fit-sides" content="cover">\n', "")
  .replace('content="width=device-width, initial-scale=1"', 'content="width=device-width, initial-scale=1, viewport-fit=cover"')
  .replace("<title>", `<meta name="description" content="${DESC}">
<meta property="og:title" content="陰キャ陽キャ診断">
<meta property="og:description" content="${DESC}">
<meta property="og:type" content="website">
<meta property="og:url" content="${URL_}">
<meta name="twitter:card" content="summary">
<title>`);
mkdirSync(join(here, "docs"), { recursive: true });
writeFileSync(join(here, "docs", "index.html"), s);
console.log("docs/index.html を書き出しました");
